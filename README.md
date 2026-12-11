# BookHub – CS240 Final Project

Modern Decoupled SPA: **React 19 + Vite + TypeScript + React Router v7 + Zustand + TanStack Query + Tailwind CSS + daisyUI**
ข้อมูลจาก Public API: [Gutendex](https://gutendex.com/) (Project Gutenberg)

- Live Demo: _ใส่ลิงก์ Vercel/Netlify ที่นี่_
- Repository: _ใส่ลิงก์ GitHub ที่นี่_
- Video: _ใส่ลิงก์คลิปนำเสนอที่นี่_

## วิธีรัน
```bash
npm install
npm run dev            # เปิด http://localhost:5173
npm run build          # ตรวจ TypeScript + build
npm run lint           # oxlint
npm run fetch-sample   # ดึงไฟล์ตัวอย่าง JSON ลง sample-data/ (ต้องต่อเน็ต)
```

## หน้าทั้ง 5
| หน้า | Route | หมายเหตุ |
|---|---|---|
| Items | `/` | 32 เล่ม/หน้า, ค้นหา, แบ่งหน้า (`?page=&search=`) |
| Detail | `/book/:id` | Dynamic route + `useParams`, บันทึกลงประวัติ "ดูล่าสุด" |
| Collection | `/collection` | บันทึกเล่มโปรด (persist ใน localStorage) |
| About | `/about` | สมาชิก + API attribution |
| Extended | `/explore` | สำรวจตามหัวข้อ/ภาษา (`?topic=&languages=`) + ส่วน "ดูล่าสุด" |

## การแบ่งหน้าที่ State
- **Zustand** (`src/stores`) – เก็บเฉพาะ **ID** ด้วย `persist`
  - `useBookStore` – ID ของหนังสือในคอลเลกชัน
  - `useHistoryStore` – ID ของหนังสือที่เปิดดูล่าสุด (สูงสุด 12 เล่ม)
  - `useUiStore` – ธีมสว่าง/มืด
- **TanStack Query** (`src/hooks/useBooks.ts`) – ดึงและ cache ข้อมูลจาก API (`staleTime` 30 นาที เพราะข้อมูลหนังสือแทบไม่เปลี่ยน) ทุกหน้าที่เรียก API มี Skeleton + Error state + ปุ่ม Retry
  - `usePrefetchNextBooks` – โหลดหน้าถัดไปล่วงหน้า กด "ถัดไป" แล้วขึ้นทันทีจาก cache
  - `useBooks` (รายการ), `useBookDetail` (รายละเอียด + `initialData` จาก cache), `useBooksByIds` (คอลเลกชัน / ดูล่าสุด – ใช้ `useQueries` ดึงทีละเล่มจาก `/books/{id}/` ใช้ cache key `['book', id]` ร่วมกับหน้า Detail แสดงทีละเล่มเมื่อโหลดเสร็จ)

## รายละเอียด UX ที่จัดการไว้
- ถ้า API ตอบช้ากว่า 4 วินาที จะแสดงข้อความแจ้งใต้ Skeleton (`SlowNotice`)
- ค้นหา/แบ่งหน้า/เปลี่ยนหัวข้อใช้ `placeholderData: keepPreviousData` – ไม่กระพริบเป็น Skeleton ซ้ำ
- `/book/:id` ที่ไม่มีอยู่จริง (HTTP 404) แสดงข้อความ "ไม่พบหนังสือ" และไม่ retry (`ApiError` ใน `lib/api.ts`)
- รูปปกโหลดไม่ได้ → แสดง placeholder (`BookCover`), ล้างคอลเลกชันมี confirm
- ธีมมืดตั้งค่าก่อนวาดหน้า (script ใน `index.html`), `<ScrollRestoration />` เลื่อนขึ้นบนเมื่อเปลี่ยนหน้า

## การแบ่งงานสมาชิก
| สมาชิก | ส่วนที่รับผิดชอบ |
|---|---|
| พีรพัฒน์ (โฟร์ท) | Router, Layout, Items, Detail, Zustand |
| มนัสนันท์ (เพ่ย) | API, TanStack Query, Collection, Explore, About |

(แก้ไขได้ที่ `src/data/members.ts` แล้วปรับตารางนี้ให้ตรงกัน)

## โครงสร้างโฟลเดอร์
```
src/
  components/  layouts/  pages/  hooks/  stores/  types/  lib/  data/
  router.tsx   main.tsx  App.tsx
docs/PRESENTATION.md   โครงสคริปต์คลิป 15 นาที
```

## เช็กลิสต์ก่อนส่งงาน
- [ ] `npm run fetch-sample` → ได้ไฟล์ใน `sample-data/` (ต้องมีไฟล์ .json)
- [ ] แคปหน้าจอทุกหน้า (Items, Detail, Collection, About, Explore) ลง `screenshots/`
- [ ] Push ขึ้น GitHub (Public หรือเชิญผู้สอน) แล้ว deploy บน Vercel/Netlify/Cloudflare Pages (มี `vercel.json` และ `public/_redirects` พร้อมแล้ว)
- [ ] อัดคลิป ~15 นาที ตาม `docs/PRESENTATION.md` แล้วใส่ลิงก์ด้านบน
- [ ] ลบ `node_modules` และ `dist` แล้ว zip เป็น `FinalProject_1680705942_BookHub.zip` (สมาชิกอีกคนแนบลิงก์วิดีโอในช่องส่งงานของตัวเอง)
