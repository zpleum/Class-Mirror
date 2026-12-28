"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useUI, digits, Icon, PasswordInput } from "../ui";

export default function Admin() {
  const { api, busy, notify, layer, confirm } = useUI();
  const [pw, setPw] = useState("");
  const [rooms, setRooms] = useState(null);
  const [f, setF] = useState({ name: "", count: "31", names: "" });
  const [seat, setSeat] = useState("");
  const [qr, setQr] = useState(null);
  const [createdLink, setCreatedLink] = useState("");
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const run = async (a, x) => { const d = await api({ admin: true, pw, a, ...x }); if (d) setRooms(d.rooms); return d; };
  const share = async (r) => { const url = `${location.origin}/r/${r.id}`; setQr({ id: r.id, url, img: await QRCode.toDataURL(url, { width: 600, margin: 1 }) }); };
  const copyLink = async (url) => {
    try { await navigator.clipboard.writeText(url); notify("คัดลอกลิงก์แล้ว"); }
    catch { notify("คัดลอกไม่ได้ ลองเปิดหน้านี้ผ่าน HTTPS หรือ localhost", true); }
  };
  const set = (k, v) => setF({ ...f, [k]: v });
  return (
    <main className="page">
      {layer}
      <header className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-green-50 text-green-800"><Icon name="lock" size={19} /></span>
        <div><p className="text-xs font-medium text-green-800">จัดการกิจกรรม</p><h1 className="text-xl font-semibold tracking-tight">ผู้ดูแล</h1></div>
      </header>
      {!rooms ? (
        <div className="box animate-enter">
          <div><h2 className="text-lg font-semibold">เข้าสู่ระบบผู้ดูแล</h2><p className="mt-1 text-sm text-neutral-600">ใส่รหัสผ่านเพื่อดูและจัดการห้อง</p></div>
          <label className="block text-sm font-medium">รหัสผ่าน<PasswordInput className="mt-1" autoComplete="current-password" placeholder="รหัสผ่านผู้ดูแล" value={pw} onChange={(e) => setPw(e.target.value)} /></label>
          <button className="btn" disabled={busy || !pw} onClick={() => run("list")}>{busy ? "กำลังเข้าสู่ระบบ" : "เข้าสู่ระบบ"}<Icon name="arrow" size={17} /></button>
        </div>
      ) : (
        <>
          <button className="alt w-full" onClick={() => run("list")}><Icon name="refresh" size={17} />รีเฟรชข้อมูล</button>
          {!rooms.length && <div className="box animate-enter !flex flex-col items-center py-8 text-center"><span className="flex size-12 items-center justify-center rounded-2xl bg-green-50 text-green-800"><Icon name="users" size={22} /></span><h2 className="font-semibold">ยังไม่มีห้องเรียน</h2><p className="text-sm text-neutral-600">สร้างห้องแรกได้จากแบบฟอร์มด้านล่าง</p></div>}
          {rooms.map((r, i) => (
            <section key={r.id} style={{ animationDelay: `${Math.min(i, 6) * 55}ms` }} className="box animate-enter">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0"><h2 className="truncate text-lg font-semibold">{r.name}</h2><p className="mt-0.5 text-xs text-neutral-500">รหัสห้อง {r.id}</p></div>
                <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${r.phase === "closed" ? "bg-neutral-100 text-neutral-600" : r.phase === "open" ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}`}><span className={`size-1.5 rounded-full ${r.phase === "closed" ? "bg-neutral-400" : r.phase === "open" ? "bg-emerald-600" : "bg-amber-500"}`} />{{ join: "รอลงชื่อ", open: "กำลังโหวต", closed: "ปิดโหวตแล้ว" }[r.phase]}</span>
              </div>
              <p className="text-sm text-neutral-600">ลงชื่อแล้ว <strong className="text-neutral-900">{r.joined}/{r.total}</strong> คน <span className="px-1 text-neutral-300">·</span>เริ่มโหวตแล้ว <strong className="text-neutral-900">{r.voting}</strong> คน</p>
              <Progress label="คะแนนที่ส่งแล้ว" value={r.votes || 0} max={r.total * (r.total - 1)} />
              {r.phase !== "closed" && <button className="btn" onClick={() => confirm(r.phase === "join" ? "เริ่มโหวตเลยไหม" : "ปิดโหวตและเปิดผล เปิดใหม่ไม่ได้", () => run("next", { id: r.id }))}><Icon name={r.phase === "join" ? "arrow" : "check"} size={17} />{r.phase === "join" ? "เริ่มโหวต" : "ปิดโหวตและดูผล"}</button>}
              <div className="flex gap-2">
                <input className="input min-w-0" readOnly aria-label={`ลิงก์เชิญห้อง ${r.name}`} value={`${origin}/r/${r.id}`} />
                <button className="alt shrink-0 px-3" aria-label={`คัดลอกลิงก์ห้อง ${r.name}`} onClick={() => copyLink(`${location.origin}/r/${r.id}`)}><Icon name="copy" size={16} />คัดลอก</button>
              </div>
              <div className="flex gap-2">
                <button className="alt grow" onClick={() => share(r)}><Icon name="qr" size={16} />QR เข้าห้อง</button>
                <button className="alt grow text-red-700 hover:border-red-200 hover:bg-red-50 hover:text-red-800" onClick={() => confirm(`ลบห้อง ${r.name} และผลทั้งหมด`, () => run("remove", { id: r.id }))}><Icon name="trash" size={16} />ลบห้อง</button>
              </div>
              {qr?.id === r.id && <div className="animate-pop rounded-2xl border border-green-900/10 bg-green-50 p-4 text-center"><img className="mx-auto w-full max-w-56 rounded-xl border border-neutral-200 bg-white p-2" src={qr.img} alt="QR เข้าห้อง" /><p className="my-2 text-xs text-neutral-600">สแกนเพื่อเข้าห้องนี้</p><button className="alt" onClick={() => copyLink(qr.url)}><Icon name="copy" size={16} />คัดลอกลิงก์</button></div>}
              <div className="flex gap-2">
                <label className="min-w-0 flex-1 text-xs font-medium text-neutral-600">รีเซ็ต PIN ตามเลขที่<input className="input mt-1" inputMode="numeric" placeholder="เช่น 12" value={seat} onChange={(e) => setSeat(digits(e.target.value, 2))} /></label>
                <button className="alt shrink-0" disabled={!seat} onClick={() => confirm(`รีเซ็ต PIN เลขที่ ${seat}`, async () => { if (await run("release", { id: r.id, seat })) notify("รีเซ็ตแล้ว"); })}><Icon name="refresh" size={16} />รีเซ็ต</button>
              </div>
            </section>
          ))}
          <section className="box animate-enter border-green-900/15 bg-gradient-to-br from-white to-green-50/70">
            <h2 className="flex items-center gap-2 text-lg font-semibold"><span className="flex size-9 items-center justify-center rounded-xl bg-green-800 text-white"><Icon name="plus" size={19} /></span>สร้างห้อง</h2>
            <label className="block text-sm font-medium">ชื่อห้อง<input className="input mt-1" placeholder="เช่น ม.6/1" value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
            <label className="block text-sm font-medium">จำนวนนักเรียน<input className="input mt-1" inputMode="numeric" value={f.count} onChange={(e) => set("count", digits(e.target.value, 2))} /></label>
            <label className="block text-sm font-medium">รายชื่อตามเลขที่ <span className="font-normal text-neutral-500">(ไม่บังคับ)</span><textarea className="input mt-1 !h-32 py-3" placeholder="ใส่ชื่อคนละบรรทัด เรียงตามเลขที่" value={f.names} onChange={(e) => set("names", e.target.value)} /></label>
            <button className="btn" disabled={busy} onClick={async () => {
              const d = await run("create", f);
              if (d?.createdId) {
                setCreatedLink(`${location.origin}/r/${d.createdId}`);
                notify("สร้างห้องแล้ว คัดลอกลิงก์เชิญได้เลย");
              }
            }}>{busy ? "กำลังสร้างห้อง" : "สร้างห้อง"}<Icon name="plus" size={17} /></button>
            {createdLink && <div className="rounded-xl border border-green-800/30 bg-green-50 p-3">
              <p className="mb-2 text-sm font-semibold">ลิงก์เชิญห้องที่เพิ่งสร้าง</p>
              <div className="flex gap-2">
                <input className="input min-w-0 bg-white" readOnly aria-label="ลิงก์เชิญห้องที่เพิ่งสร้าง" value={createdLink} />
                <button className="alt shrink-0 px-3" onClick={() => copyLink(createdLink)}><Icon name="copy" size={16} />คัดลอก</button>
              </div>
            </div>}
          </section>
        </>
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
