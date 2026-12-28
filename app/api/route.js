import { neon } from "@neondatabase/serverless";
import { createHash, randomInt } from "crypto";

const hash = (s) => createHash("sha256").update(String(s)).digest("hex");
const fail = (error, status = 400, headers) => Response.json({ error }, { status, headers });
const RATE_WINDOW_MS = 15 * 60 * 1000;
const rateKey = (scope) => hash(`rate-v1:${scope}`);

function clientAddress(req) {
  return req.headers.get("x-vercel-forwarded-for")
    || req.headers.get("x-real-ip")
    || req.headers.get("x-forwarded-for")
    || "local";
}

async function blockedFor(sql, bucket) {
  const [row] = await sql`select greatest(1, ceil(extract(epoch from (blocked_until - now()))))::int as seconds
    from rate_limits where bucket = ${bucket} and blocked_until > now()`;
  return Number(row?.seconds || 0);
}

async function blockedForEither(sql, firstBucket, secondBucket) {
  const [row] = await sql`select case when max(blocked_until) is null then 0
    else greatest(1, ceil(extract(epoch from (max(blocked_until) - now()))))::int end as seconds
    from rate_limits where bucket in (${firstBucket}, ${secondBucket}) and blocked_until > now()`;
  return Number(row?.seconds || 0);
}

async function recordFailure(sql, bucket, limit) {
  await sql`delete from rate_limits where updated_at < now() - interval '1 day'`;
  const [row] = await sql`
    insert into rate_limits(bucket, window_started_at, attempts, updated_at)
    values(${bucket}, now(), 1, now())
    on conflict(bucket) do update set
      window_started_at = case
        when rate_limits.blocked_until > now() then rate_limits.window_started_at
        when rate_limits.window_started_at <= now() - (${RATE_WINDOW_MS} * interval '1 millisecond') then now()
        else rate_limits.window_started_at end,
      attempts = case
        when rate_limits.blocked_until > now() then rate_limits.attempts
        when rate_limits.window_started_at <= now() - (${RATE_WINDOW_MS} * interval '1 millisecond') then 1
        else rate_limits.attempts + 1 end,
      blocked_until = case
        when rate_limits.blocked_until > now() then rate_limits.blocked_until
        when rate_limits.window_started_at <= now() - (${RATE_WINDOW_MS} * interval '1 millisecond') then null
        when rate_limits.attempts + 1 >= ${limit} then now() + (${RATE_WINDOW_MS} * interval '1 millisecond')
        else null end,
      updated_at = now()
    returning attempts`;
  const seconds = await blockedFor(sql, bucket);
  return { attempts: Number(row.attempts), blockedSeconds: seconds };
}

const tooManyAttempts = (seconds) => fail(
  `ลองใหม่ได้ในอีกประมาณ ${Math.max(1, Math.ceil(seconds / 60))} นาที`,
  429,
  { "Retry-After": String(seconds) },
);

export async function POST(req) {
  try { return await handle(await req.json(), req); }
  catch (e) {
    if (e.code === "23505") return fail("เครื่องนี้ลงชื่อด้วยเลขที่อื่นแล้ว");
    console.error(e.message);
    return fail("ระบบขัดข้อง ลองอีกครั้ง");
  }
}

async function handle(b, req) {
  const sql = neon(process.env.DATABASE_URL);
  const ip = clientAddress(req);
  if (b.admin) {
    const bucket = rateKey(`admin:${ip}`);
    const blocked = await blockedFor(sql, bucket);
    if (blocked) return tooManyAttempts(blocked);
    if (!process.env.ADMIN_PASSWORD || b.pw !== process.env.ADMIN_PASSWORD) {
      const result = await recordFailure(sql, bucket, 5);
      if (result.blockedSeconds) return tooManyAttempts(result.blockedSeconds);
      return fail("รหัสผ่านไม่ถูกต้อง");
    }
    if (b.a === "list") await sql`delete from rate_limits where bucket = ${bucket}`;
    let createdId = null;
    if (b.a === "create") {
      const n = Number(b.count);
      if (!Number.isInteger(n) || n < 2 || n > 60) return fail("จำนวนนักเรียนต้องเป็น 2–60");
      const id = String(randomInt(100000, 1000000));
      createdId = id;
      const names = String(b.names || "").split("\n");
      await sql.transaction([
        sql`insert into rooms(id, name) values(${id}, ${b.name || "ห้องเรียน"})`,
        ...Array.from({ length: n }, (_, i) => sql`insert into students(room_id, seat, name) values(${id}, ${i + 1}, ${names[i]?.trim().slice(0, 40) || ""})`),
      ]);
    }
    if (b.a === "next") await sql`update rooms set phase = case phase when 'join' then 'open' else 'closed' end where id = ${b.id}`;
    if (b.a === "release") await sql`update students set pin = null, device = null, fails = 0 where room_id = ${b.id} and seat = ${Number(b.seat)}`;
    if (b.a === "remove") await sql`delete from rooms where id = ${b.id}`;
    const rooms = await sql`select r.*, count(*)::int as total, count(s.pin)::int as joined,
      count(*) filter (where cardinality(s.done) > 0)::int as voting,
      sum(cardinality(s.done))::int as votes
      from rooms r join students s on s.room_id = r.id group by r.id order by r.name`;
    return Response.json({ rooms, createdId });
  }

  if (b.a === "room") {
    const bucket = rateKey(`room-lookup:${ip}`);
    const blocked = await blockedFor(sql, bucket);
    if (blocked) return tooManyAttempts(blocked);
    const [candidate] = await sql`select name from rooms where id = ${String(b.id)}`;
    if (!candidate) {
      const result = await recordFailure(sql, bucket, 60);
      if (result.blockedSeconds) return tooManyAttempts(result.blockedSeconds);
      return fail("ไม่พบห้องนี้");
    }
    await sql`delete from rate_limits where bucket = ${bucket}`;
    return Response.json({ name: candidate.name });
  }

  const [room] = await sql`select * from rooms where id = ${String(b.id)}`;
  if (!room) return fail("ไม่พบห้องนี้");
  if (!/^\d{6}$/.test(b.pin)) return fail("PIN ต้องเป็นตัวเลข 6 หลัก");
  let [me] = await sql`select * from students where room_id = ${room.id} and seat = ${Number(b.seat) || 0}`;
  if (!me) return fail("ไม่มีเลขที่นี้ในห้อง");
  const seatBucket = rateKey(`pin-seat:${room.id}:${me.seat}`);
  const ipBucket = rateKey(`pin-ip:${ip}`);
  const blocked = await blockedForEither(sql, seatBucket, ipBucket);
  if (blocked) return tooManyAttempts(blocked);
  const pin = hash(`${me.id}:${b.pin}`);
  if (!me.pin) {
    if (b.a !== "join") return fail("กรุณาเข้าห้องใหม่");
    [me] = await sql`update students set pin = ${pin}, device = ${hash(b.device)} where id = ${me.id} and pin is null returning *`;
    if (!me) return fail("เลขที่นี้เพิ่งถูกใช้");
  }
  if (me.pin !== pin) {
    const seatResult = await recordFailure(sql, seatBucket, 5);
    const ipResult = await recordFailure(sql, ipBucket, 100);
    const blockedSeconds = Math.max(seatResult.blockedSeconds, ipResult.blockedSeconds);
    if (blockedSeconds) return tooManyAttempts(blockedSeconds);
    return fail("PIN ไม่ถูกต้อง หรือเลขที่นี้มีคนใช้แล้ว");
  }

  if (b.a === "join") await sql`delete from rate_limits where bucket = ${seatBucket}`;
  if (b.a === "vote") {
    const target = Number(b.target);
    const [t] = await sql`select 1 from students where id = ${target} and room_id = ${room.id} and id <> ${me.id}`;
    if (room.phase !== "open" || !t || ![1, 2, 3, 4, 5].includes(b.level)) return fail("บันทึกไม่ได้");
    const tags = (Array.isArray(b.tags) ? b.tags : []).slice(0, 8).map((x) => String(x).slice(0, 30));
    const [, saved] = await sql.transaction([
      sql`select 1 from rooms where id = ${room.id} for update`,
      sql`with m as (update students set done = array_append(done, ${target}::int) where id = ${me.id} and not (${target}::int = any(done)) returning room_id)
        insert into votes(room_id, target, level, tags, note)
        select room_id, ${target}, ${b.level}, ${tags}, ${String(b.note || "").slice(0, 300)} from m returning 1`,
      // เขียนคะแนนทั้งห้องใหม่แบบสุ่มลำดับ ไม่ให้รู้ว่าแถวไหนเพิ่งบันทึก
      sql`with d as (delete from votes where room_id = ${room.id} returning *)
        insert into votes(room_id, target, level, tags, note, hidden)
        select room_id, target, level, tags, note, hidden from d order by random()`,
    ]);
    if (!saved.length) return fail("คุณโหวตคนนี้แล้ว");
  }
  if (b.a === "share") await sql`update students set public = ${!!b.public} where id = ${me.id}`;
  if (b.a === "hide") await sql`update votes set hidden = ${!!b.hidden} where id = ${b.vote} and target = ${me.id}`;

  const students = await sql`select id, seat, name, public, done from students where room_id = ${room.id} order by seat`;
  const mine = students.find((s) => s.id === me.id);
  const need = 1;
  const closed = room.phase === "closed";
  let results = null, view = null;
  const get = async (id) => {
    const v = await sql`select id, level, tags, note, hidden from votes where target = ${id} order by id`;
    return v.length >= need ? v : null;
  };
  results = await get(me.id);
  const other = students.find((s) => s.id === b.view && s.public);
  if (closed && other) view = { seat: other.seat, name: other.name, votes: (await get(other.id))?.filter((v) => !v.hidden) || null };
  return Response.json({ name: room.name, phase: room.phase, me: me.id, done: mine.done, public: mine.public, need, results, view,
    students: students.map(({ done, ...s }) => s) });
}
