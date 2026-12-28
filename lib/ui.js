"use client";
import { useState } from "react";

export const LEVELS = { 1: ["เป็นแบบนี้ดีแล้ว", "bg-leaf text-white"], 2: ["ปรับอีกนิดจะดีมาก", "bg-sun text-ink"], 3: ["ควรปรับปรุงอย่างยิ่ง", "bg-peach text-ink"] };

export function useApi() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const call = async (body) => {
    setBusy(true); setError("");
    try {
      const r = await fetch("/api", { method: "POST", body: JSON.stringify(body) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      return d;
    } catch (e) { setError(e.message || "เชื่อมต่อไม่ได้"); return null; }
    finally { setBusy(false); }
  };
  const alert = error && <p role="alert" className="rounded-xl bg-red-100 p-3 text-red-800">{error}</p>;
  return { call, busy, alert };
}

export function Seats({ students, cols, look, onPick }) {
  return (
    <section className="rounded-3xl bg-[#eef3df] p-2 ring-1 ring-board/10">
      <p className="mx-auto mb-3 w-2/3 rounded-b-2xl bg-board py-1 text-center text-sm text-chalk">กระดานหน้าห้อง</p>
      <div className={cols > 6 ? "overflow-x-auto" : ""}>
        <div className="grid gap-x-1.5 gap-y-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(${cols > 6 ? "3rem" : "0"}, 1fr))` }}>
          {students.map((s, i) => (
            <button key={s.id} onClick={() => onPick(s)} aria-label={`${i + 1} ${s.name}`}
              className={`flex aspect-[4/5] min-w-0 flex-col items-center justify-center rounded-t-xl rounded-b-md border-b-[6px] border-board/30 p-0.5 shadow-sm transition active:scale-90 ${look(s)}`}>
              <b className="text-lg leading-none">{i + 1}</b>
              <span className="line-clamp-2 w-full break-all text-center text-[10px] leading-tight">{s.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
