"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useUI, digits, Switch, Icon, PasswordInput } from "../../ui";

const LEVELS = [[5, "ดีมาก", "bg-green-700 text-white"], [4, "ดี", "bg-green-300"], [3, "พอใช้", "bg-yellow-300"], [2, "ควรปรับปรุง", "bg-orange-300"], [1, "ควรปรับปรุงอย่างยิ่ง", "bg-red-300"]];
const TAGS = ["มีน้ำใจ", "รับผิดชอบ", "รับฟังผู้อื่น", "เป็นมิตร", "ควรระวังคำพูด", "ควรควบคุมอารมณ์", "ควรตรงต่อเวลา", "ควรช่วยงานกลุ่ม"];
const empty = { level: 0, tags: [], note: "" };

export default function Room() {
  const { id } = useParams();
  const { api, busy, notify, layer, confirm } = useUI();
  const [seat, setSeat] = useState("");
  const [pin, setPin] = useState("");
  const [d, setD] = useState(null);
  const [pick, setPick] = useState(null);
  const [form, setForm] = useState(empty);
  const [find, setFind] = useState("");

  const call = async (a, x, quiet) => {
    let device;
    try { device = localStorage.device ||= crypto.randomUUID(); } catch { device = crypto.randomUUID(); }
    const r = await api({ a, id, seat, pin, device, ...x }, quiet);
    if (r) setD((old) => ({ ...r, view: x?.view ? r.view : old?.view }));
    return r;
  };
  const live = d && d.phase !== "closed";
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => call("state", {}, true), 3000);
    return () => clearInterval(t);
  }, [live]);

  if (!d) return (
    <main className="page">
      {layer}
      <header className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-green-50 text-green-800"><Icon name="door" size={19} /></span>
        <h1 className="text-xl font-semibold">เข้าห้อง {id}</h1>
      </header>
      <div className="box animate-enter">
        <div><h2 className="text-lg font-semibold">ลงชื่อเข้าร่วม</h2><p className="mt-1 text-sm text-neutral-600">ใส่เลขที่และตั้ง PIN 6 หลักสำหรับเข้าดูผลของคุณ</p></div>
        <label className="block text-sm font-medium">เลขที่ของคุณ<input className="input mt-1" inputMode="numeric" value={seat} onChange={(e) => setSeat(digits(e.target.value, 2))} /></label>
        <label className="block text-sm font-medium">PIN 6 หลัก<PasswordInput className="mt-1 tracking-[0.3em]" inputMode="numeric" value={pin} onChange={(e) => setPin(digits(e.target.value, 6))} /></label>
        <p className="flex items-start gap-2 rounded-2xl bg-amber-50 p-3 text-xs leading-5 text-amber-900"><Icon name="info" size={16} className="mt-0.5" />จำ PIN นี้ไว้สำหรับกลับมาดูผลของตัวเอง</p>
        <button className="btn" disabled={busy || !seat || pin.length < 6} onClick={() => call("join")}>{busy ? "กำลังเข้าห้อง" : "เข้าห้อง"}<Icon name="arrow" size={17} /></button>
      </div>
    </main>
  );

  const others = d.students.filter((s) => s.id !== d.me);
  const list = (d.phase === "closed" ? d.students.filter((s) => s.public && s.id !== d.me) : others).filter((s) => `${s.seat} ${s.name}`.includes(find.trim()));
  const open = (s) => {
    if (d.phase === "closed") return call("state", { view: s.id });
    if (d.done.includes(s.id)) return notify("โหวตคนนี้แล้ว");
    setPick(s); setForm(empty);
  };
  const save = async () => {
    if (await call("vote", { target: pick.id, ...form })) { setPick(null); notify(`บันทึกเลขที่ ${pick.seat} แล้ว`); }
  };
  return (
    <main className="page">
      {layer}
      <header className="flex items-end justify-between gap-2">
        <div className="min-w-0"><h1 className="truncate text-2xl font-semibold tracking-tight">{d.name}</h1><p className="mt-1 text-sm text-neutral-600">คุณคือเลขที่ <strong className="text-neutral-900">{seat}</strong></p></div>
        <button className="alt min-h-10 px-3" onClick={() => confirm("ออกจากห้องบนเครื่องนี้", () => { setD(null); setPin(""); })}><Icon name="door" size={15} />ออก</button>
      </header>

      {d.phase === "join" && <div className="box animate-enter !flex items-center gap-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-800"><Icon name="users" size={20} /></span><div><p className="font-semibold">ลงชื่อแล้ว</p><p className="text-sm text-neutral-600">รอผู้ดูแลเริ่มกิจกรรมได้เลย</p></div></div>}
      {d.phase === "open" && (
        <>
          <div className="box animate-enter"><Progress label="โหวตเพื่อนแล้ว" value={d.done.length} max={others.length} /></div>
          <Result title="ผลของฉัน" votes={d.results} need={d.need} onHide={(vote, hidden) => call("hide", { vote, hidden })} />
        </>
      )}
      {d.phase === "closed" && (
        <>
          <div className="box"><div className="flex items-start gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800"><Icon name="heart" size={18} /></span><div className="flex-1"><p className="font-semibold">แบ่งปันผลของคุณ</p><p className="text-xs leading-5 text-neutral-500">เพื่อนจะเห็นผลที่คุณเลือกเปิดเผยได้</p><Switch label="ให้เพื่อนเห็นผลของฉัน" on={d.public} onChange={(v) => call("share", { public: v })} /></div></div></div>
          <Result title="ผลของฉัน" votes={d.results} need={d.need} onHide={(vote, hidden) => call("hide", { vote, hidden })} />
          <h2 className="flex items-center gap-2 text-lg font-semibold"><Icon name="sparkles" size={19} className="text-green-800" />ผลที่เพื่อนเปิดเผย</h2>
          {d.view && <Result title={`เลขที่ ${d.view.seat} ${d.view.name}`} votes={d.view.votes} need={d.need} />}
        </>
      )}
      {d.phase !== "join" && (
        <>
          <label className="relative block"><Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" /><input className="input pl-11" aria-label="ค้นหาเลขที่หรือชื่อ" placeholder="ค้นหาเลขที่หรือชื่อ" value={find} onChange={(e) => setFind(e.target.value)} /></label>
          <div className="grid grid-cols-6 gap-1">
            {list.map((s) => {
              const done = d.phase === "open" && d.done.includes(s.id);
              return (
                <button key={s.id} onClick={() => open(s)} className={`group relative flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border p-1 transition duration-200 hover:-translate-y-0.5 hover:border-green-700/50 active:scale-95 ${done ? "border-green-800 bg-green-800 text-white" : "border-green-950/15 bg-white"}`}>
                  {done && <span className="absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-white/20"><Icon name="check" size={13} /></span>}
                  <span className={`text-xl font-semibold tabular-nums ${done ? "" : "text-green-900"}`}>{s.seat}</span>
                  <span className={`w-full truncate text-[11px] ${done ? "text-white/90" : "text-neutral-600"}`}>{done ? "โหวตแล้ว" : s.name || "เลขที่ " + s.seat}</span>
                </button>
              );
            })}
          </div>
          {!list.length && <div className="box !flex flex-col items-center py-8 text-center"><span className="flex size-11 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-500"><Icon name="search" size={20} /></span><p className="font-medium">ไม่พบรายการ</p><p className="text-sm text-neutral-500">ลองค้นหาด้วยเลขที่หรือชื่ออื่น</p></div>}
        </>
      )}

      {pick && (
        <div className="sheet">
          <div role="dialog" aria-modal="true" className="panel">
            <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-medium text-green-800">ให้ความเห็นอย่างหวังดี</p><h2 className="text-xl font-semibold">เลขที่ {pick.seat} {pick.name}</h2></div><button className="alt size-10 min-h-10 p-0" aria-label="ปิดหน้าต่าง" onClick={() => setPick(null)}><Icon name="close" size={18} /></button></div>
            <p className="pt-1 text-sm text-neutral-600">โดยรวมแล้ว คุณคิดว่าเพื่อนคนนี้เป็นอย่างไร</p>
            {LEVELS.map(([n, t, c]) => <button key={n} aria-pressed={form.level === n} onClick={() => setForm({ ...form, level: n })} className={`flex min-h-12 w-full items-center justify-between rounded-2xl border px-4 text-left transition duration-200 ${form.level === n ? `${c} border-green-950 font-semibold` : "border-neutral-200 bg-white hover:border-green-700/40 hover:bg-green-50/60"}`}><span>{t}</span><span className={`flex size-5 items-center justify-center rounded-full ${form.level === n ? "bg-white/30" : c}`}>{form.level === n && <Icon name="check" size={13} />}</span></button>)}
            <div className="flex flex-wrap gap-2">
              {TAGS.map((t) => <button key={t} aria-pressed={form.tags.includes(t)} className={`alt min-h-10 px-3 aria-pressed:border-green-800 aria-pressed:bg-green-50 aria-pressed:text-green-950 ${form.tags.includes(t) ? "border-green-800 bg-green-50 text-green-950" : ""}`} onClick={() => setForm({ ...form, tags: form.tags.includes(t) ? form.tags.filter((x) => x !== t) : [...form.tags, t] })}>{form.tags.includes(t) && <Icon name="check" size={14} />}{t}</button>)}
            </div>
            <label className="block text-sm font-medium">ฝากข้อความไว้ได้<span className="ml-1 font-normal text-neutral-500">(ไม่บังคับ)</span><textarea className="input mt-1 !h-24 py-3" maxLength={300} placeholder="เขียนให้ตรงประเด็นและรักษาน้ำใจ" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></label>
            <p className="flex items-center gap-1.5 text-xs text-neutral-500"><Icon name="info" size={14} />บันทึกแล้วแก้ไขไม่ได้</p>
            <button className="btn" disabled={busy || !form.level} onClick={save}>{busy ? "กำลังบันทึก" : "บันทึกความเห็น"}<Icon name={busy ? "refresh" : "check"} size={17} /></button>
          </div>
        </div>
      )}
    </main>
  );
}

function Progress({ label, value, max }) {
  const percent = max ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span>{label}</span><span className="font-semibold tabular-nums">{value} / {max} · {percent}%</span>
      </div>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="h-3 overflow-hidden rounded-full bg-green-100 ring-1 ring-green-900/10">
      <div className="h-full rounded-full border-r border-green-950/20 bg-gradient-to-r from-emerald-500 via-green-600 to-lime-500 transition-[width] duration-500 ease-out" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function Result({ title, votes, need, onHide }) {
  if (!votes) return <div className="box animate-enter !flex items-start gap-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-800"><Icon name="sparkles" size={19} /></span><div><h2 className="font-semibold">{title}</h2><p className="mt-1 text-sm leading-5 text-neutral-600">ผลจะเริ่มแสดงเมื่อมีเพื่อนส่งความเห็นเข้ามา</p></div></div>;
  const visible = votes.filter((v) => !v.hidden);
  const average = visible.length ? visible.reduce((sum, v) => sum + v.level, 0) / visible.length : null;
  const summary = average === null
    ? ["ยังไม่มีคะแนนที่แสดง", "คุณซ่อนคะแนนทั้งหมดไว้ ลองแสดงบางรายการเพื่อดูสรุปภาพรวม"]
    : visible.length === 1
      ? ["มีความเห็นเข้ามาแล้ว", "นี่เป็นมุมมองเบื้องต้นจากเพื่อน 1 คน ลองดูคำตอบเพิ่มเติมเมื่อมีคะแนนเข้ามา"]
    : average >= 4.5
      ? ["จุดเด่นของคุณชัดเจน", "เพื่อนให้คะแนนในระดับสูง ลองรักษาสิ่งที่ทำได้ดีไว้นะ"]
      : average >= 3.5
        ? ["มีหลายอย่างที่ทำได้ดี", "คะแนนโดยรวมไปในทางที่ดี และยังมีบางเรื่องให้ลองพัฒนาต่อ"]
        : average >= 2.5
          ? ["มีมุมมองที่หลากหลาย", "ลองอ่านคำตอบและข้อเสนอแนะประกอบ เพื่อเห็นภาพชัดขึ้น"]
          : ["มีเรื่องให้ลองพัฒนา", "ค่อย ๆ เลือกสิ่งที่อยากปรับทีละอย่าง ความเปลี่ยนแปลงเริ่มได้จากก้าวเล็ก ๆ"];
  const tags = {};
  visible.forEach((v) => (v.tags || []).forEach((t) => (tags[t] = (tags[t] || 0) + 1)));
  const ranked = Object.entries(tags).sort((a, b) => b[1] - a[1]);
  const strengths = ranked.filter(([tag]) => !tag.startsWith("ควร"));
  const growth = ranked.filter(([tag]) => tag.startsWith("ควร"));
  const count = visible.length || 1;
  return (
    <section className="space-y-4 rounded-3xl border border-emerald-900/15 bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2"><span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800"><Icon name="sparkles" size={17} /></span><div><h2 className="text-lg font-semibold">{title}</h2><p className="mt-1 text-sm text-neutral-500">สรุปจาก {visible.length} คำตอบที่แสดงอยู่</p></div></div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-emerald-800 via-green-800 to-teal-700 p-4 text-white sm:p-5">
        <p className="text-sm text-emerald-100">คะแนนเฉลี่ย</p>
        <div className="mt-1 flex items-end gap-2"><strong className="text-5xl leading-none tabular-nums">{average === null ? "–" : average.toFixed(1)}</strong><span className="pb-1 text-sm text-emerald-100">/ 5 คะแนน</span></div>
        <h3 className="mt-4 text-lg font-semibold">{summary[0]}</h3>
        <p className="mt-1 text-sm leading-6 text-emerald-50">{summary[1]}</p>
      </div>

      <div className="rounded-2xl bg-neutral-50 p-4">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold"><Icon name="users" size={16} className="text-green-800" />คะแนนที่ได้รับ</h3>
        <div className="space-y-3">
          {LEVELS.map(([n, label, color]) => {
            const amount = visible.filter((v) => v.level === n).length;
            const percent = Math.round((amount / count) * 100);
            return <div key={n} className="flex items-center gap-3 text-xs sm:text-sm">
              <span className="w-28 shrink-0 text-neutral-700">{label}</span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-neutral-200"><div className={`h-full rounded-full ${color.split(" ")[0]} transition-[width] duration-500`} style={{ width: `${percent}%` }} /></div>
              <span className="w-12 text-right tabular-nums text-neutral-500">{amount} คน</span>
            </div>;
          })}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <TagSummary title="สิ่งที่เพื่อนเห็นเป็นจุดเด่น" items={strengths} empty="ยังไม่มีแท็กในส่วนนี้" positive />
        <TagSummary title="เรื่องที่เพื่อนชวนให้ลองพัฒนา" items={growth} empty="ยังไม่มีข้อเสนอแนะในส่วนนี้" />
      </div>

      <div className="rounded-2xl border border-neutral-200 p-4">
        <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold"><Icon name="heart" size={16} className="text-green-800" />ข้อความจากเพื่อน</h3>
        {votes.some((v) => v.note) ? <div className="space-y-2">{votes.filter((v) => v.note).map((v, i) => (
          <div key={v.id || i} className={`flex items-start justify-between gap-3 rounded-xl p-3 text-sm ${v.hidden ? "bg-neutral-100 text-neutral-500" : "bg-emerald-50/70"}`}>
            <p className="min-w-0 whitespace-pre-wrap break-words">{v.hidden ? "ซ่อนข้อความนี้อยู่" : v.note}</p>
            {onHide && <button className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-emerald-800 underline underline-offset-2" onClick={() => onHide(v.id, !v.hidden)}>{v.hidden ? "แสดง" : "ซ่อน"}</button>}
          </div>
        ))}</div> : <p className="text-sm text-neutral-500">ยังไม่มีข้อความเพิ่มเติม</p>}
      </div>
      <p className="text-center text-xs leading-5 text-neutral-500">ผลนี้เป็นมุมมองจากเพื่อน ใช้เป็นข้อมูลประกอบการพัฒนาตัวเองได้ ไม่ใช่คำตัดสินว่าคุณเป็นคนแบบไหน</p>
    </section>
  );
}

function TagSummary({ title, items, empty, positive = false }) {
  return <div className="rounded-2xl border border-neutral-200 p-4">
    <h3 className="mb-3 text-sm font-semibold">{title}</h3>
    {items.length ? <div className="flex flex-wrap gap-2">{items.map(([tag, amount]) => (
      <span key={tag} className={`rounded-xl px-3 py-2 text-xs font-medium ${positive ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900"}`}>
        {tag}<span className="ml-1 opacity-70">{amount}</span>
      </span>
    ))}</div> : <p className="text-sm text-neutral-500">{empty}</p>}
  </div>;
}
