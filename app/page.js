"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUI, digits, Icon } from "./ui";

export default function Home() {
  const [code, setCode] = useState("");
  const { api, busy, layer } = useUI();
  const router = useRouter();
  const go = async () => { if (code.length === 6 && (await api({ a: "room", id: code }))) router.push(`/r/${code}`); };
  return (
    <main className="page flex flex-col">
      {layer}
      <header className="animate-enter space-y-2">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight">เห็นตัวเอง<br />ผ่านมุมมองของเพื่อน</h1>
      </header>
      <details open className="order-2 group animate-enter stagger-2 overflow-hidden rounded-3xl border border-green-900/15 bg-white transition-colors duration-200 hover:border-green-800/35">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-gradient-to-br from-green-900 via-green-800 to-emerald-800 px-4 py-4 text-white transition-colors hover:from-green-950 hover:via-green-900 hover:to-emerald-900 sm:px-5">
          <span className="flex min-w-0 items-center gap-3"><span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10"><Icon name="lightbulb" size={21} /></span><span className="min-w-0"><span className="block text-xs font-medium tracking-wide text-green-100">ทำไมเราถึงมีกิจกรรมนี้</span><span className="mt-1 block text-[15px] font-semibold leading-snug sm:text-base">เข้าใจตัวเอง และเติบโตไปด้วยกัน</span></span></span>
          <span className="flex shrink-0 items-center gap-1.5"><span className="fold-label fold-closed hidden text-xs text-green-100 sm:inline">อ่านต่อ</span><span className="fold-label fold-open hidden text-xs text-green-100 sm:inline">ย่อ</span><span className="fold-chevron flex size-9 items-center justify-center rounded-xl bg-white/10 transition-transform duration-300"><Icon name="chevron" size={18} /></span></span>
        </summary>
        <div className="fold-content border-t border-green-900/10">
          <div className="px-4 pt-4 sm:px-5 sm:pt-5">
            <div className="flex items-start gap-3 rounded-2xl border border-green-900/5 bg-gradient-to-br from-green-50 to-emerald-50/70 p-4">
              <p className="text-sm leading-6 text-green-950">ทุกวันเราได้เรียน ทำงาน และใช้เวลาอยู่กับเพื่อน คนรอบตัวอาจเห็นบางอย่างในตัวเราที่เราไม่ทันสังเกต ทั้งสิ่งที่เราทำได้ดีและสิ่งที่ค่อย ๆ ปรับได้</p>
            </div>
          </div>
          <div className="space-y-5 p-4 sm:p-5">
            <p className="text-sm leading-6 text-neutral-700">เมื่อโตขึ้น เราจะได้พบผู้คน กลุ่มเพื่อน และสังคมที่หลากหลายกว่าเดิม การรับฟังความเห็นอย่างเปิดใจและรู้จักปรับตัวจึงเป็นทักษะสำคัญ กิจกรรมนี้เปิดโอกาสให้เราได้ฝึกทั้งการให้ความเห็นอย่างหวังดี และการรับฟังความเห็นของเพื่อนแล้วนำกลับมาทบทวนตัวเอง</p>

          <div className="space-y-3">
            <article className="rounded-2xl bg-emerald-50 p-4">
              <div className="flex items-center gap-2"><span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-emerald-800/10 text-emerald-900"><Icon name="search" size={17} /></span><h3 className="font-semibold">ให้ความเห็นจากสิ่งที่เห็นจริง</h3></div>
              <p className="mt-2 pl-9 text-sm leading-6 text-neutral-700">ลองนึกถึงการกระทำหรือเหตุการณ์ที่เคยพบ แล้วตอบตามจริงด้วยความหวังดี เลือกจุดเด่นและเรื่องที่เพื่อนอาจลองพัฒนาได้</p>
            </article>
            <article className="rounded-2xl bg-amber-50 p-4">
              <div className="flex items-center gap-2"><span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-amber-700/10 text-amber-900"><Icon name="heart" size={17} /></span><h3 className="font-semibold">เขียนให้ตรงประเด็นและรักษาน้ำใจ</h3></div>
              <p className="mt-2 pl-9 text-sm leading-6 text-neutral-700">ถ้าจะฝากข้อความ ลองบอกให้ชัดว่าอยากให้ปรับเรื่องไหนและเพราะอะไร หลีกเลี่ยงคำล้อเลียน การเหมารวม หรือเรื่องส่วนตัวที่ทำให้เพื่อนอับอาย</p>
            </article>
            <article className="rounded-2xl bg-sky-50 p-4">
              <div className="flex items-center gap-2"><span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-sky-800/10 text-sky-900"><Icon name="sparkles" size={17} /></span><h3 className="font-semibold">อ่านผลเพื่อเลือกสิ่งที่จะนำไปใช้</h3></div>
              <p className="mt-2 pl-9 text-sm leading-6 text-neutral-700">ผลของตัวเองจะแสดงเมื่อมีเพื่อนตอบ และอัปเดตเมื่อมีคำตอบเพิ่ม ลองดูทั้งคะแนน หัวข้อที่เพื่อนเลือก และข้อความ แล้วเลือกสิ่งที่คิดว่านำไปพัฒนาตัวเองได้</p>
            </article>
          </div>

          <div className="rounded-2xl border border-green-900/10 bg-green-50/70 p-4">
            <h3 className="font-semibold text-green-950">เจตนาของกิจกรรม</h3>
            <p className="mt-1 text-sm leading-6 text-neutral-700">กิจกรรมนี้ตั้งใจให้เราได้เรียนรู้และเข้าใจกันมากขึ้น ไม่ได้จัดขึ้นเพื่อแข่งขัน แบ่งฝ่าย หรือทำให้เพื่อนทะเลาะกัน ความเห็นของแต่ละคนเป็นเพียงมุมมองหนึ่ง ใช้เป็นข้อมูลประกอบการทบทวนได้ แต่ไม่ใช่คำตัดสินคุณค่าของใคร</p>
          </div>
          </div>
        </div>
      </details>
      <section className="order-1 animate-enter stagger-1 overflow-hidden rounded-3xl border border-green-900/15 bg-white">
        <div className="flex items-center gap-3 bg-gradient-to-br from-green-900 via-green-800 to-emerald-800 px-4 py-4 text-white sm:px-5">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10"><Icon name="door" size={20} /></span>
          <div><p className="text-xs font-medium tracking-wide text-green-100">เข้าร่วมกิจกรรม</p><h2 className="mt-1 font-semibold">ใส่รหัสห้อง 6 หลักที่ได้รับจากผู้ดูแล</h2></div>
        </div>
        <div className="space-y-3 p-4 sm:p-5">
          <label className="block text-sm font-medium">รหัสห้อง<input className="input mt-1 text-center text-2xl tracking-[0.35em]" inputMode="numeric" value={code} onChange={(e) => setCode(digits(e.target.value, 6))} onKeyDown={(e) => e.key === "Enter" && go()} /></label>
          <button className="btn" disabled={busy || code.length < 6} onClick={go}>{busy ? "กำลังตรวจสอบ" : "เข้าห้อง"}<Icon name="arrow" size={18} /></button>
        </div>
      </section>
      <Link href="/admin" className="order-3 mx-auto flex w-fit items-center gap-2 rounded-xl px-3 py-2 text-sm text-neutral-600 transition hover:bg-white hover:text-green-900"><Icon name="lock" size={15} />สำหรับผู้ดูแล<Icon name="arrow" size={14} /></Link>
    </main>
  );
}
