# โครงสคริปต์คลิปนำเสนอ BookHub (~15 นาที)

ใช้ภาษาทางการ อธิบายให้ครบ สมาชิกทุกคนต้องบอกส่วนที่ตนเองรับผิดชอบและอธิบายโค้ดส่วนนั้นอย่างละเอียด

| เวลา | หัวข้อ | ผู้พูด | สิ่งที่ต้องพูด/โชว์ |
|---|---|---|---|
| 0:00–1:00 | แนะนำทีมและโปรเจกต์ | ทั้งคู่ | ชื่อ-รหัส-ชื่อเล่น, BookHub คืออะไร, Tech Stack (React 19, Vite, TS, Router v7, Zustand, TanStack Query, Tailwind + daisyUI) |
| 1:00–2:30 | ที่มาและเหตุผลที่เลือก Gutendex | โฟร์ท | หนังสือสาธารณสมบัติจาก Project Gutenberg, ไม่ต้องใช้ API key, JSON ชัดเจน, มีข้อมูลหลายหมื่นเล่ม (≥ 20 รายการ), รองรับ `search` `topic` `languages` `ids` `page` |
| 2:30–5:30 | Live Demo ทุกหน้า | สลับกัน | Items (ค้นหา/แบ่งหน้า/URL query) → Detail (`/book/:id`) → กดบันทึก → Collection (รีเฟรชแล้วยังอยู่) → Explore + ดูล่าสุด → About → สลับธีม → ย่อหน้าจอเป็นมือถือ |
| 5:30–8:00 | Routing & โครงสร้างหน้า | โฟร์ท | `createBrowserRouter`, `MainLayout` + `<Outlet />`, `<NavLink />`, dynamic route `book/:id` + `useParams`, route `*` (404), `useSearchParams` |
| 8:00–10:30 | การใช้ Zustand | โฟร์ท | 3 stores, `persist` (localStorage), เก็บเฉพาะ ID ไม่เก็บ object จาก API, ใช้ selector ลด re-render, ตัวอย่างใน DevTools → Application → Local Storage |
| 10:30–13:00 | การใช้ TanStack Query | เพ่ย | `QueryClient` (`staleTime`, `gcTime`, `retry`), query key แยกตามพารามิเตอร์, `useBookDetail` + `initialData` จาก cache, `useBooksByIds` (รวมคอลเลกชัน/ดูล่าสุด), `keepPreviousData`, `prefetchQuery` โหลดหน้าถัดไปล่วงหน้า, เปิด Network/Query DevTools ให้เห็นว่า cache ทำงาน |
| 13:00–14:00 | Loading / Error / Responsive | เพ่ย | Skeleton, ปุ่มลองใหม่ (ปิดเน็ตใน DevTools เพื่อสาธิต), 404 ของ `/book/:id`, ตัวอย่างบนมือถือ/แท็บเล็ต |
| 14:00–14:40 | หน้า Extended: Explore + ดูล่าสุด | เพ่ย | แนวคิด: ค้นหาตามหัวข้อ/ภาษา (เก็บตัวกรองใน URL แชร์ลิงก์ได้) และประวัติการดู (Zustand เก็บ ID → Query ดึงข้อมูล) |
| 14:40–15:00 | สรุป | ทั้งคู่ | แยกหน้าที่ Client State / Server State ได้อย่างไร, API attribution, ขอบคุณ |

## คำถามที่ควรเตรียมตอบ
- ทำไมไม่เก็บ object หนังสือใน Zustand? → ซ้ำซ้อนกับ Query cache และข้อมูลอาจล้าสมัย; เก็บแค่ ID แล้วให้ Query ดึงข้อมูลสด
- `staleTime` คืออะไรและเลือกค่าเท่าไรเพราะอะไร? → 30 นาทีสำหรับรายการ/รายละเอียด เพราะข้อมูลหนังสือแทบไม่เปลี่ยน และ Gutendex ตอบช้า จึงลดจำนวนครั้งที่ต้องเรียก API
- `initialData` ในหน้า Detail ช่วยอะไร? → แสดงข้อมูลทันทีจาก cache ของรายการ ไม่ต้องรอ API
- ทำไมหน้าคอลเลกชันไม่ใช้ `?ids=` ของ Gutendex? → ทดสอบแล้วช้ามาก จึงใช้ `useQueries` ดึงทีละเล่มจาก `/books/{id}/` ซึ่งเร็วกว่า ใช้ cache key เดียวกับหน้า Detail, แสดงทีละเล่ม, และเพิ่ม/ลบรายการไม่ทำให้ต้องดึงใหม่
- `as T` กับ `res.json()` ปลอดภัยไหม? → ไม่ใช่ `any` แต่ TypeScript ตรวจได้เฉพาะตอน compile ไม่ได้ตรวจข้อมูลจริงตอนรัน
