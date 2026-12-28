<div align="center">
  <img src="public/class-mirror-logo.svg" width="96" height="96" alt="Class Mirror logo" />
  <h1>Class Mirror</h1>
  <p><strong>See yourself through your classmates’ perspective.</strong></p>
  <p>A simple classroom feedback activity for reflection, understanding, and growth.</p>

  <a href="https://nextjs.org/"><img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-111827?logo=next.js&logoColor=white"></a>
  <a href="https://react.dev/"><img alt="React 19" src="https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white"></a>
  <a href="https://neon.tech/"><img alt="Neon PostgreSQL" src="https://img.shields.io/badge/Database-Neon_PostgreSQL-00e599?logo=postgresql&logoColor=111827"></a>
  <a href="https://vercel.com/"><img alt="Deploy on Vercel" src="https://img.shields.io/badge/Deploy-Vercel-111827?logo=vercel&logoColor=white"></a>
</div>

<br />

<div align="center">
  <a href="#ภาษาไทย">ภาษาไทย</a> · <a href="#english">English</a>
</div>

---

## ภาษาไทย

Class Mirror เป็นเว็บกิจกรรมสำหรับห้องเรียน ให้เพื่อนส่งความเห็นเกี่ยวกับจุดเด่นและเรื่องที่อาจพัฒนาต่อได้ เพื่อให้แต่ละคนได้รู้จักตัวเองผ่านมุมมองของคนรอบตัว

กิจกรรมนี้ตั้งใจให้ใช้เพื่อเรียนรู้และเข้าใจกัน ไม่ใช่การแข่งขันหรือการตัดสินคุณค่าของใคร ผู้เข้าร่วมควรตอบตามสิ่งที่พบจริง ใช้ถ้อยคำด้วยความหวังดี และนำผลไปคิดต่ออย่างเหมาะสม

### ✨ ความสามารถ

- สร้างห้องเรียนและรายชื่อนักเรียนได้สูงสุด 60 คน
- แจกทางเข้าห้องด้วย QR code หรือลิงก์เชิญที่คัดลอกได้
- นักเรียนลงชื่อด้วยเลขที่และ PIN 6 หลัก
- ให้คะแนนเพื่อนระดับ 1–5 เลือกหัวข้อ และฝากข้อความได้
- โหวตให้เพื่อนแต่ละคนได้ครั้งเดียว และไม่สามารถโหวตให้ตัวเอง
- ดูผลของตัวเองได้เมื่อมีคำตอบแรกเข้ามา ผลจะอัปเดตระหว่างเปิดโหวต
- เลือกเปิดเผยผลของตัวเองหลังผู้ดูแลปิดโหวต
- ผู้ดูแลเริ่มหรือปิดโหวต ดูจำนวนผู้เข้าร่วม และรีเซ็ต PIN ได้
- จำกัดการลองรหัสผ่านผู้ดูแลและ PIN ที่ผิดซ้ำ ๆ พร้อมพักการลองชั่วคราว

### 🧰 เทคโนโลยี

| ส่วน | เทคโนโลยี |
| --- | --- |
| เว็บแอป | Next.js 15, React 19 |
| ฐานข้อมูล | Neon PostgreSQL |
| ไดรเวอร์ฐานข้อมูล | `@neondatabase/serverless` |
| QR code | `qrcode` |
| สไตล์ | Tailwind CSS 4 |
| โฮสต์ที่แนะนำ | Vercel |

### 🚀 เริ่มใช้งานในเครื่อง

#### สิ่งที่ต้องมี

- Node.js รุ่นที่รองรับ Next.js 15
- บัญชี Neon และฐานข้อมูล PostgreSQL
- รหัสผ่านผู้ดูแลที่คาดเดายาก

#### 1. ติดตั้งแพ็กเกจ

```bash
npm install
```

#### 2. สร้างฐานข้อมูลบน Neon

1. สร้างโปรเจกต์และฐานข้อมูลใน [Neon Console](https://console.neon.tech/)
2. เปิด **SQL Editor** และเลือกฐานข้อมูลที่ต้องการใช้
3. วางเนื้อหาทั้งหมดจาก [`schema.sql`](schema.sql) แล้วกด Run
4. คัดลอก connection string จากหน้า **Connect** ของ Neon โดยใช้ pooled connection หากมีให้เลือก

> `schema.sql` ใช้สร้างตารางสำหรับฐานข้อมูลใหม่ ให้รันหนึ่งครั้งต่อฐานข้อมูล อย่ารันซ้ำบนฐานข้อมูลที่มีตารางอยู่แล้ว

ถ้าใช้ฐานข้อมูลเดิม ให้วางและรัน [`migrations/001_rate_limits.sql`](migrations/001_rate_limits.sql) ใน Neon SQL Editor เพื่อเพิ่มตารางที่ใช้กับระบบจำกัดการลองรหัส

#### 3. ตั้งค่าตัวแปรแวดล้อม

คัดลอก `.env.example` เป็น `.env.local` แล้วใส่ค่าจริง:

```env
DATABASE_URL=postgresql://user:password@your-neon-host/dbname?sslmode=require
ADMIN_PASSWORD=replace-with-a-long-random-password
```

อย่าใส่เครื่องหมายคำพูดครอบ connection string และอย่า commit `.env.local` หรือแชร์ `ADMIN_PASSWORD` ต่อสาธารณะ

#### 4. เปิดเว็บ

```bash
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000) ในเบราว์เซอร์

### 🏫 วิธีใช้กิจกรรม

#### ผู้ดูแล

1. เข้า `/admin` แล้วใส่ `ADMIN_PASSWORD`
2. สร้างห้อง ตั้งชื่อ จำนวนคน และใส่รายชื่อเรียงตามเลขที่ได้ (รายชื่อเป็นตัวเลือก)
3. ส่งลิงก์หรือ QR code ให้เพื่อนเข้าห้องและลงชื่อด้วยเลขที่กับ PIN 6 หลัก
4. ตรวจจำนวนผู้ลงชื่อ แล้วกด **เริ่มโหวต**
5. เมื่อกิจกรรมเสร็จ กด **ปิดโหวตและดูผล**
6. หากมีคนเข้าใช้ PIN ไม่ได้ ให้รีเซ็ต PIN ตามเลขที่จากหน้าผู้ดูแล

#### นักเรียน

1. เปิดลิงก์เชิญหรือสแกน QR code แล้วใส่เลขที่กับ PIN 6 หลัก
2. ในครั้งแรก ให้ตั้ง PIN ที่จำได้ เพื่อใช้กลับมาดูผล
3. เมื่อเริ่มโหวต เลือกชื่อเพื่อน ให้คะแนน และเลือกหัวข้อที่ตรงกับสิ่งที่พบจริง
4. ฝากข้อความสั้น ๆ ได้ โดยเขียนให้ชัดเจนและรักษาน้ำใจ
5. ดูผลของตัวเองได้เมื่อมีเพื่อนส่งความเห็นเข้ามา ผลจะอัปเดตระหว่างกิจกรรม
6. หลังปิดโหวต สามารถเลือกได้ว่าจะเปิดเผยผลของตัวเองให้เพื่อนดูหรือไม่

### 🔐 ข้อมูลและความเป็นส่วนตัว

- PIN และรหัสอุปกรณ์ถูกเก็บเป็นค่าแฮช ไม่ได้เก็บเป็นข้อความต้นฉบับ
- รหัสผ่านผู้ดูแลผิด 5 ครั้งต่อ IP ใน 15 นาทีจะพักการลอง 15 นาที; PIN ผิด 5 ครั้งต่อเลขที่หรือ 100 ครั้งต่อ IP ใน 15 นาทีจะพักการลอง 15 นาที
- การลองรหัสห้องที่ไม่มีอยู่ 60 ครั้งต่อ IP ใน 15 นาทีจะพักการลอง 15 นาที
- กุญแจจำกัดการลองเก็บเป็นค่าแฮช และแถวที่ไม่มีการใช้งานเกิน 24 ชั่วโมงจะถูกลบเมื่อมีการบันทึกความพยายามใหม่
- ตาราง `votes` ไม่มีคอลัมน์ผู้โหวตโดยตรง แต่ระบบเก็บรายการเป้าหมายที่นักเรียนแต่ละคนโหวตไว้ใน `students.done` เพื่อป้องกันการโหวตซ้ำ
- ด้วยเหตุนี้จึงไม่ควรอธิบายกิจกรรมนี้ว่าไม่ระบุตัวตนอย่างสมบูรณ์ ผู้ที่เข้าถึงฐานข้อมูลหรือข้อมูลสำรองอาจอนุมานความเชื่อมโยงได้
- ผลของนักเรียนคนอื่นจะแสดงเมื่อห้องปิดแล้ว และเจ้าของผลเปิดเผยผลของตัวเอง
- การลบห้องจะลบรายชื่อนักเรียนและคะแนนที่เกี่ยวข้องตาม foreign key แบบ cascade
- ผู้ดูแลควรใช้รหัสผ่านที่คาดเดายาก และจำกัดผู้ที่เข้าถึง Neon กับ Vercel environment variables

### ☁️ Deploy บน Vercel

1. Push โปรเจกต์ขึ้น GitHub
2. Import repository ใน [Vercel](https://vercel.com/new)
3. ตั้งค่า `DATABASE_URL` และ `ADMIN_PASSWORD` ใน **Project Settings → Environment Variables**
4. Deploy แล้วเปิด URL จริงเพื่อตรวจการเข้าห้องและใช้งานผู้ดูแล

### 🗂️ โครงสร้างไฟล์

```text
app/
├── admin/page.js       # หน้าผู้ดูแลและจัดการห้อง
├── api/route.js        # API ของห้อง การลงชื่อ และการโหวต
├── r/[id]/page.js      # หน้าเข้าร่วมและโหวตในห้อง
├── page.js             # หน้าแรก
├── layout.js           # metadata และแถบนำทางหลัก
├── ui.js               # องค์ประกอบ UI ที่ใช้ร่วมกัน
└── globals.css         # สไตล์หลัก
public/
└── class-mirror-logo.svg
schema.sql              # โครงสร้างฐานข้อมูลเริ่มต้น
migrations/             # SQL migration สำหรับฐานข้อมูลที่มีอยู่แล้ว
```

### 🛠️ คำสั่งที่ใช้บ่อย

| คำสั่ง | การทำงาน |
| --- | --- |
| `npm run dev` | เปิดโหมดพัฒนา |
| `npm run build` | สร้าง production build |
| `npm start` | เปิด production server หลัง build |

<div align="center"><sub>⭐ ถ้าโปรเจกต์นี้เป็นประโยชน์กับห้องเรียนของคุณ ฝากดาวไว้ หรือ 🍴 fork ไปปรับใช้ต่อได้เลย</sub></div>

---

## English

Class Mirror is a classroom feedback app. Students can share observations about classmates’ strengths and areas they may want to develop, then use the feedback to reflect on themselves.

The activity is intended to support learning and mutual understanding. It is not a contest or a judgment of anyone’s worth. Participants should answer from things they have actually observed, write with care, and decide thoughtfully what feedback to use.

### ✨ Features

- Create classrooms with up to 60 students
- Invite participants with a shareable link or QR code
- Join with a seat number and a six-digit PIN
- Rate classmates from 1 to 5, choose feedback tags, and optionally leave a note
- Vote for each classmate once; self-voting is not allowed
- View your own results after the first response arrives; results update while voting is open
- Choose whether to share your results after the administrator closes voting
- Administrators can start or close voting, view participation, and reset a student’s PIN
- Repeated incorrect administrator passwords and PINs are rate-limited with a temporary cooldown

### 🧰 Tech stack

| Area | Technology |
| --- | --- |
| Web app | Next.js 15, React 19 |
| Database | Neon PostgreSQL |
| Database driver | `@neondatabase/serverless` |
| QR codes | `qrcode` |
| Styling | Tailwind CSS 4 |
| Suggested hosting | Vercel |

### 🚀 Run locally

#### Requirements

- A Node.js version supported by Next.js 15
- A Neon account and a PostgreSQL database
- A strong administrator password

#### 1. Install packages

```bash
npm install
```

#### 2. Create the Neon database

1. Create a project and database in the [Neon Console](https://console.neon.tech/).
2. Open **SQL Editor** and select the database you want to use.
3. Paste the contents of [`schema.sql`](schema.sql) and run it.
4. Copy the connection string from **Connect** in Neon. Use the pooled connection when available.

> `schema.sql` initializes a new database. Run it once per database; do not rerun it on a database that already has these tables.

For an existing database, run [`migrations/001_rate_limits.sql`](migrations/001_rate_limits.sql) in the Neon SQL Editor to add the rate-limit table.

#### 3. Configure environment variables

Copy `.env.example` to `.env.local` and fill in the real values:

```env
DATABASE_URL=postgresql://user:password@your-neon-host/dbname?sslmode=require
ADMIN_PASSWORD=replace-with-a-long-random-password
```

Do not wrap the connection string in quotes. Keep `.env.local` and `ADMIN_PASSWORD` private.

#### 4. Start the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 🏫 How to run an activity

#### Administrator

1. Open `/admin` and enter `ADMIN_PASSWORD`.
2. Create a room, choose its name and student count, and optionally paste student names in seat order.
3. Share the invite link or QR code. Students join with their seat number and a six-digit PIN.
4. Check participation and select **Start voting**.
5. When the activity is finished, select **Close voting and view results**.
6. Reset a student’s PIN from the admin page if they can no longer sign in.

#### Student

1. Open the invite link or scan the QR code, then enter your seat number and a six-digit PIN.
2. On your first visit, choose a PIN you can remember for viewing your results later.
3. When voting opens, select a classmate, choose a rating, and select tags based on what you have observed.
4. You may leave a short note. Keep it clear and considerate.
5. Your results appear after the first response and update while the activity is open.
6. After voting closes, you can choose whether to share your results with classmates.

### 🔐 Data and privacy

- PINs and device identifiers are stored as hashes rather than their original text.
- Five wrong administrator passwords from one IP in 15 minutes trigger a 15-minute cooldown. PINs trigger the same cooldown after 5 failures for one seat or 100 failures from one IP in 15 minutes.
- Sixty invalid room-code lookups from one IP in 15 minutes trigger a 15-minute cooldown.
- Rate-limit keys are hashed, and rows inactive for more than 24 hours are pruned as new failures are recorded.
- The `votes` table does not have a direct voter column. However, each student’s voted target IDs are stored in `students.done` to prevent duplicate votes.
- For that reason, the activity should not be described as fully anonymous. Someone with database or backup access may be able to infer connections.
- Another student’s results are shown only after the room is closed and that student has enabled sharing.
- Deleting a room also deletes its students and related votes through cascading foreign keys.
- Administrators should use a strong password and limit access to Neon and Vercel environment variables.

### ☁️ Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add `DATABASE_URL` and `ADMIN_PASSWORD` under **Project Settings → Environment Variables**.
4. Deploy, then open the production URL and verify room access and the admin page.

### 🗂️ Project structure

```text
app/
├── admin/page.js       # Admin page and room management
├── api/route.js        # Room, sign-in, and voting API
├── r/[id]/page.js      # Room join and voting page
├── page.js             # Home page
├── layout.js           # Metadata and global navigation
├── ui.js               # Shared UI components
└── globals.css         # Global styles
public/
└── class-mirror-logo.svg
schema.sql              # Initial database schema
migrations/             # SQL migrations for existing databases
```

### 🛠️ Common commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server after building |

<div align="center"><sub>⭐ If this project helps your classroom, leave a star or 🍴 fork it and make it your own.</sub></div>

<div align="center">
  <br />
  <sub>🌱 Built to help classmates learn, reflect, and grow together.</sub>
</div>
