import "./globals.css";
import Link from "next/link";
import { Brand, Icon } from "./ui";
export const metadata = {
  title: "Class Mirror · รู้จักกันและพัฒนาตัวเอง",
  description: "กิจกรรมรับฟังมุมมองจากเพื่อน เพื่อเข้าใจตัวเองและเลือกสิ่งที่อยากพัฒนา",
  icons: { icon: "/class-mirror-logo.svg" },
};
export default function Layout({ children }) {
  return (
    <html lang="th">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600&display=swap" /></head>
      <body>
        <nav aria-label="เมนูหลัก" className="site-nav">
          <div className="mx-auto flex h-16 max-w-xl items-center justify-between px-4 sm:px-6">
            <Link href="/" aria-label="Class Mirror กลับหน้าหลัก" className="rounded-2xl outline-none transition-opacity hover:opacity-80 focus-visible:ring-4 focus-visible:ring-green-700/20"><Brand /></Link>
            <Link href="/" className="inline-flex min-h-10 items-center gap-2 rounded-xl px-0 text-xs font-medium text-neutral-600 transition-colors hover:text-green-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700/30 sm:text-sm"><Icon name="home" size={16} /><span>หน้าแรก</span></Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
