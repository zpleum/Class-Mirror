"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const iconPaths = {
  sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z" /><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" /><path d="m5 3 .7 1.3L7 5l-1.3.7L5 7l-.7-1.3L3 5l1.3-.7L5 3Z" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
  lightbulb: <><path d="M9 18h6m-5 4h4" /><path d="M8.2 14.5A7 7 0 1 1 15.8 14.5c-.9.7-1.3 1.5-1.5 2.5h-4.6c-.2-1-.6-1.8-1.5-2.5Z" /></>,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.6 9A7 7 0 0 1 18 6l2 1M4 17l2 1a7 7 0 0 0 12.4-3" /></>,
  qr: <><path d="M3 7V4a1 1 0 0 1 1-1h3M17 3h3a1 1 0 0 1 1 1v3M21 17v3a1 1 0 0 1-1 1h-3M7 21H4a1 1 0 0 1-1-1v-3" /><path d="M7 7h4v4H7zM15 7h2M15 11h2M7 15h4v4H7zM15 15h4v4h-4z" /></>,
  trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6" /><path d="M10 11v5m4-5v5" /></>,
  door: <><path d="M4 21h16M6 21V4l12-2v19" /><path d="M14 12h.01" /></>,
  home: <><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2v-9Z" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  plus: <path d="M12 5v14m-7-7h14" />,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
  close: <path d="m18 6-12 12M6 6l12 12" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  eyeOff: <><path d="m3 3 18 18" /><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" /><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7a10.4 10.4 0 0 0 4-.8" /></>,
};

export function Icon({ name, size = 18, className = "" }) {
  return <svg aria-hidden="true" className={`shrink-0 ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{iconPaths[name] || iconPaths.sparkles}</svg>;
}

export function Brand({ compact = false, className = "" }) {
  return <span className={`inline-flex min-w-0 items-center gap-2.5 ${className}`}>
    <img src="/class-mirror-logo.svg" width="40" height="40" alt="" className="size-10 shrink-0" />
    <span className="min-w-0"><span className="block text-base font-bold leading-tight tracking-tight text-green-950">Class Mirror</span>{!compact && <span className="mt-0.5 block truncate text-[11px] leading-tight text-neutral-500">รู้จักกันและพัฒนาตัวเอง</span>}</span>
  </span>;
}

export function PasswordInput({ value, onChange, className = "", ...props }) {
  const [shown, setShown] = useState(false);
  return <span className="relative block">
    <input {...props} type={shown ? "text" : "password"} value={value} onChange={onChange} className={`input pr-12 ${className}`} />
    <button type="button" aria-label={shown ? "ซ่อนรหัส" : "แสดงรหัส"} aria-pressed={shown} onClick={() => setShown((current) => !current)} className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-xl text-neutral-500 transition hover:bg-green-50 hover:text-green-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700/25">
      <Icon name={shown ? "eyeOff" : "eye"} size={18} />
    </button>
  </span>;
}

export function useUI() {
  const [toast, setToast] = useState(null);
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const notify = (text, bad) => { setToast({ text, bad }); setTimeout(() => setToast(null), 3000); };
  const api = async (body, quiet) => {
    if (!quiet) setBusy(true);
    try {
      const r = await fetch("/api", { method: "POST", body: JSON.stringify(body) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      return d;
    } catch (e) { if (!quiet) notify(e.message, true); return null; }
    finally { if (!quiet) setBusy(false); }
  };
  const layer = mounted ? createPortal((
    <>
      {ask && (
        <div className="sheet !z-30">
          <div role="alertdialog" aria-modal="true" className="panel animate-pop">
            <div className="mb-2 flex size-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-800"><Icon name="info" size={22} /></div>
            <p className="text-lg font-semibold">{ask.text}</p>
            <button className="btn" onClick={() => { setAsk(null); ask.run(); }}>ยืนยัน</button>
            <button className="alt w-full" onClick={() => setAsk(null)}>ยกเลิก</button>
          </div>
        </div>
      )}
      {toast && <p role="status" className={`fixed inset-x-4 top-4 z-40 mx-auto flex max-w-sm items-center gap-3 rounded-2xl border p-4 text-sm font-medium text-white animate-pop ${toast.bad ? "border-red-500 bg-red-700" : "border-green-600 bg-green-900"}`}><span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10"><Icon name={toast.bad ? "info" : "check"} size={17} /></span>{toast.text}</p>}
    </>
  ), document.body) : null;
  return { api, busy, notify, layer, confirm: (text, run) => setAsk({ text, run }) };
}

export const digits = (s, n) => s.replace(/\D/g, "").slice(0, n);

export function Switch({ on, label, onChange }) {
  return (
    <button role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex w-full items-center justify-between gap-4 py-2 text-left">
      <span className="text-sm font-medium">{label}</span><span className={`flex h-7 w-12 shrink-0 rounded-full p-1 transition-colors ${on ? "justify-end bg-green-700" : "bg-neutral-300"}`}><span className="size-5 rounded-full border border-green-950/10 bg-white transition-transform" /></span>
    </button>
  );
}
