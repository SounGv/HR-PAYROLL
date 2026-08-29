# สแกนโปรเจกต์ NEXA HR & Payroll

วันที่สแกน: 29 สิงหาคม 2026  
แหล่งที่สแกน: `SounGv/GV-HR` โฟลเดอร์ `nexa/`  
(path บนเครื่อง: `C:\Users\Gadgetvilla\Downloads\Projects ทดลอง\HR&PAYROLL\nexa\` — คลาวด์เอเจนต์เข้าโฟลเดอร์ Windows ไม่ได้ จึงอ่านสำเนาบน GitHub ที่ตรงกับโปรเจกต์นี้)

ชื่อสินค้าในแอป: **GV One People Platform** (`manifest.webmanifest`)  
แพ็กเกจ npm: `nexa@0.1.0`

---

## สรุปหนึ่งหน้า

NEXA เป็นระบบ HR + Payroll แบบ **Next.js 15 App Router ชุดเดียว** (UI + API route handlers) สำหรับองค์กรไทยของ Gadgetvilla มีครบทั้งเข้างาน (GPS / QR / เซลฟี / geofence), ลา, OT, ประเมินผล 360, สวัสดิการ, และเครื่องคิดเงินเดือนไทย (ภาษีขั้นบันได + ประกันสังคม)

ขนาดที่สแกนได้:

| รายการ | จำนวน |
|---|---|
| ไฟล์ใน `nexa/` | 951 |
| บรรทัดโค้ด `src/` (`.ts` / `.tsx`) | ~76,081 |
| โมดูล `src/features/` | 58 |
| API route handlers | 190 |
| หน้า `page.tsx` | 136 |
| Prisma models | 64 |
| Prisma migrations | 42 |
| ไฟล์เทสอัตโนมัติ | **0** |

สถานะภาพรวม: **ใช้งานได้จริงเกือบทุกโมดูลที่อยู่ในเมนู** — ไม่ใช่ skeleton อีกต่อไป แม้ `README.md` ในโฟลเดอร์ nexa จะยังบอกว่าเหลือแค่ Employee + placeholder

---

## สแตกและสถาปัตยกรรม

```
Next.js 15.5 (App Router, Turbopack) · React 19 · TypeScript
Tailwind v4 · shadcn/ui (Base UI) · TanStack Query + Table
Prisma 6 · PostgreSQL (Supabase pooler + DIRECT_URL)
JWT httpOnly cookie (jose) + refresh หมุน + CSRF double-submit
RBAC แบบ module:action · multi-tenant ทุก query ผูก companyId จากเซสชัน
PWA (manifest + sw.js) · มือถือห่อ desktop หน้าด้วย auto-shell
Deploy: Vercel (root directory = nexa) + Supabase
```

โครงสร้างหลัก:

```
nexa/
  src/app/(auth)/     ล็อกอิน / ลงทะเบียน / ลืมรหัส
  src/app/(app)/      หน้าใช้งานหลังล็อกอิน (server permission gate)
  src/app/api/        backend ทั้งระบบ (190 routes)
  src/features/<mod>/ components · hooks · api · schema · service · types
  src/lib/auth/       jwt · password · session · rbac · csrf
  src/config/         permissions · navigation · mobile routes
  prisma/             schema + 42 migrations + seed
```

รูปแบบโมดูลซ้ำกันทั้งระบบ: **Zod schema → service (Prisma + companyId) → route handler (`requirePermission`) → TanStack Query hook → หน้า UI**

---

## Auth / ความปลอดภัย

มีอยู่แล้วและออกแบบมาค่อนข้างแน่น:

- JWT access 15 นาที ใน cookie httpOnly + refresh 14 วัน เก็บเป็น SHA-256 ใน `RefreshToken` (revoke / reuse detection)
- CSRF double-submit บน POST/PUT/PATCH/DELETE ใน `middleware.ts`
- MFA TOTP + recovery codes + QR setup
- Google OAuth (ลิงก์บัญชีที่มีอยู่แล้วเท่านั้น ไม่สร้างบริษัทใหม่)
- Forgot/reset password (Resend ถ้ามีคีย์ ไม่มีคีย์จะ log ในคอนโซล)
- Session list / revoke อื่น
- ทุก query ธุรกิจผูก `companyId` จากเซสชัน ไม่รับจาก client
- Soft delete (`deletedAt`) + `AuditLog`
- Payslip public verify (`/verify/payslip/[id]`) ไม่โชว์ยอดเงิน

ช่องว่างด้านความปลอดภัย / ops:

| รายการ | ระดับ | รายละเอียด |
|---|---|---|
| ไม่มีเทสอัตโนมัติ | สูง | เงินเดือน / RBAC / geofence ไม่มี regression test |
| `xlsx@0.18.5` | กลาง | แพ็กเกจนี้มีประวัติ prototype pollution — ใช้ตอน import Excel |
| Redis / R2 ใน `.env.example` | ต่ำ | **ยังไม่มีโค้ดเรียกใช้** — ประกาศไว้แต่ยังไม่ต่อ |
| Microsoft OAuth ใน `.env.example` | ต่ำ | มีตัวแปร แต่ไม่มี implementation |
| `ANTHROPIC_API_KEY` ใน `.env.example` | ต่ำ | โค้ดจริงใช้ **Gemini** (`GEMINI_API_KEY`) ไม่ใช่ Anthropic |
| บัญชี seed | ปกติสำหรับเดโม | `Password123!` — ห้ามใช้บนโปรดักชัน |
| เซลฟีเช็คอิน | กลาง | เก็บเป็น data URL ในคำขอ (สูงสุด ~3MB) ยังไม่ใช้ object storage |
| โมดูล `developer` ใน permissions | ต่ำ | มีในแคตตาล็อกสิทธิ์ แต่ยังไม่มี Developer API จริง |

---

## โมดูลที่มีอยู่ (พร้อมใช้)

ทุกไอเท็มใน `NAV_GROUPS` ตั้ง `ready: true` แล้ว หน้า `/coming-soon` ยังอยู่แต่ไม่ได้ถูกชี้จากเมนูหลัก

### เวลาทำงาน
- เข้า/ออกงาน: GPS, geofence, WFH, นอกสถานที่ (เหตุผล), พักเบรก, อารมณ์ตอนออกงาน
- **สแกน QR สาขา** (`jsQR` + กล้องหลัง) payload `NEXA-CHECKIN:<branchId>` — หน้าพิมพ์ QR ที่ `/branches/[id]/qr`
- เซลฟียืนยันตัว + สลับกล้อง
- แก้เวลาเข้า-ออก (correction + อนุมัติ)
- กะงาน, สลับกะ, วันหยุด, นโยบายเข้างานของบริษัท

### การลา / OT / คำขอ
- ลา (รวมรายชั่วโมง), โควตา, OT, คิวอนุมัติรวมที่ `/requests`
- เวิร์กโฟลว์อนุมัติกำหนดเอง

### พนักงาน / องค์กร
- พนักงานครบฟอร์ม (เงินเดือน, ธนาคาร, ประเภทจ้าง รายเดือน/วัน/ชม., เอกสาร, บัญชีผู้ใช้)
- แผนก, ตำแหน่ง, โครงสร้างองค์กร, สาขา, ศูนย์ต้นทุน
- สรรหา (ตำแหน่งงาน + ผู้สมัคร)
- ทรัพย์สิน + มอบหมาย
- นำเข้า Excel (พนักงาน / เวลา / KPI / ประเมิน / เงินเดือน)

### ประเมินและพัฒนา (ส่วนที่หนาที่สุดในโค้ด)
- แคมเปญ, เทมเพลตคำถาม, ตารางประเมินอัตโนมัติ, competency matrix, 360, calibration, nine-box, succession, KPI/OKR-style goals, development plan, recognition, อบรม, ประชุม

### เบิกจ่าย / สวัสดิการ
- ค่าใช้จ่ายทั่วไป, ค่ารักษา (เพดาน), กู้เงินบริษัท, ประวัติ, รายงานสวัสดิการ

### เงินเดือน (มีโค้ดครบ แต่ซ่อนจากเมนูหลัก)
หน้า `/payroll` ใช้งานได้ แต่ถูกจงใจซ่อนจาก sidebar ตามโน้ต “hidden pending HR” — ต้องการโฟกัสเข้างาน/ลา/ประเมินก่อน

เครื่องคิดใน `src/features/payroll/calc.ts`:
- ฐานจ่าย รายเดือน / รายวัน / รายชั่วโมง
- OT ที่อนุมัติแล้ว
- หักลาไม่รับค่าจ้าง (`baseSalary / 30`)
- ขาดงาน / รอรีวิว (ช่องรับค่ามีแล้ว — ขาดงานอัตโนมัติยังไม่เปิด เพราะเป็น policy)
- มาสายตามเรตราคาที่ตั้ง
- ภาษีหัก ณ ที่จ่าย 8 ขั้น + ลดหย่อนคู่สมรส/บุตร/บิดามารดา/ประกัน
- ประกันสังคม 5% เพดาน 15,000
- ปิดงวด (`PayrollPeriod` lock)
- สลิป + QR verify + ส่งอีเมล HTML (PDF เป็น print ในเบราว์เซอร์)

ดูรายละเอียดช่องว่างเงินเดือนเพิ่มใน `nexa/PAYROLL_AUDIT.md` (12 ส.ค. 2026) — บางรายการในรายงานนั้นถูกแก้ไปแล้วหลังวันที่นั้น (เช่น ลดหย่อนภาษีส่วนบุคคล, มาสาย)

### อื่นๆ
- แดชบอร์ด, ปฏิทินองค์กร, ประกาศ, แจ้งเตือน, คู่มือ HR
- AI Assistant บน **Google Gemini** (function calling กับข้อมูล HR จริง) ไม่ใช่ Anthropic ตาม `.env.example`
- LINE Messaging (push + กลุ่ม) ถ้าตั้งคีย์
- PWA ติดตั้งได้, ทางลัดเช็คอิน / ลา / AI

---

## การสแกน (QR / กล้อง) ที่มีอยู่แล้ว

คำว่า “สแกน” ในโฟลเดอร์นี้ชี้ไปที่ฟีเจอร์กล้องสามจุด ไม่ใช่ช่องว่าง:

| จุด | ไลบรารี | ใช้ทำอะไร |
|---|---|---|
| เข้า/ออกงาน | `jsqr` + `getUserMedia` | สแกน QR สาขา แทน GPS |
| สลิปเงินเดือน | `qrcode` | สร้าง QR ไปหน้า verify สาธารณะ |
| MFA | `qrcode` + `otpauth` | QR ตั้งค่าแอป authenticator |
| เซลฟีเช็คอิน | กล้องหน้า | หลักฐานตัวตน (ยังไม่ใช่ face recognition) |

ไม่มีสแกนบาร์โค้ดสินค้า, สแกนบัตรประชาชน, หรือ OCR เอกสาร

---

## โมเดลฐานข้อมูล (64)

แกนหลัก: `Company` `Branch` `Department` `CostCenter` `Position` `User` `Role` `Permission` `Employee` `AuditLog`

เวลา: `AttendanceRecord` `AttendanceCorrectionRequest` `Holiday` `ShiftTemplate` `ShiftAssignment` `ShiftSwapRequest`

เงิน: `PayrollRecord` `PayrollPeriod` `ExpenseClaim` `CompanyLoanRequest` `EmployeeDocument`

ประเมิน: `EvaluationCampaign` `EvaluationParticipant` `EvaluationResponse` `EvaluationTemplate*` `Competency*` `CalibrationSession` `SuccessionPlan` `Goal` `DevelopmentPlan`

อื่นๆ: `LeaveRequest` `LeaveBalance` `OvertimeRequest` `Asset` `JobPosting` `Candidate` `Notification` `Announcement` `Meeting` `TrainingCourse` `ApprovalWorkflow` `LineGroupTarget` `AiAccessGrant` `Recognition`

---

## สิ่งที่ README ของ nexa ทำให้เข้าใจผิด

`nexa/README.md` ยังเขียนว่า:

> Foundation + Employee module are complete … Remaining modules link to a placeholder

**ไม่ตรงกับโค้ดปัจจุบัน** เมนูหลักทุกอัน `ready: true`, มี 58 feature folders และ 190 API routes ควรอัปเดต README ให้สะท้อนสถานะจริง

`.env.example` ก็คลาดเคลื่อนเรื่อง AI (Anthropic vs Gemini) และประกาศ Redis/R2/Microsoft ที่ยังไม่มีโค้ด

---

## ช่องว่างที่เหลือ (เรียงตามผลกระทบ)

1. **ไม่มีเทส** — ความเสี่ยงสูงสุดก่อนขึ้นโปรดักชันจ่ายเงินจริง
2. **Payroll ซ่อนจากเมนู** — โค้ดพร้อม แต่ HR ยังไม่ให้โชว์; ยังขาด multi-step approve, batch PDF, รายงานแยก cost center, ยืนยันเพดาน สปส.
3. **หักขาดงานอัตโนมัติ** — มี input ในสูตรแล้ว แต่ยังไม่เดินจริง ต้องตัดสินนโยบาย
4. **เซลฟี/เอกสารยังไม่ขึ้น object storage** — R2 ประกาศไว้แต่ยังไม่ต่อ; รูปวิ่งใน JSON data URL
5. **Phase 14 mobile UX** ใน `docs/mobile-ux-reference.md` ยังไม่ทำ — มือถือตอนนี้ห่อหน้าเดสก์ท็อป ไม่ใช่แอปพนักงาน 5 แท็บตามม็อก
6. **Developer API / Redis cache / Microsoft login** — อยู่ในแผนหรือ env แต่ยังไม่มี
7. **แพ็กเกจ `xlsx` เก่า** — ควรย้ายไป SheetJS community / exceljs ก่อนเปิด import ให้กว้าง

---

## บัญชีเดโม (หลัง `npm run db:seed`)

รหัสผ่านทุกบัญชี: `Password123!`

| บทบาท | อีเมล |
|---|---|
| Super Admin | admin@nexa.co.th |
| HR Manager | hr@nexa.co.th |
| Manager | manager@nexa.co.th |
| Employee | employee@nexa.co.th |
| Finance | finance@nexa.co.th |

รันที่เครื่อง: Node 20+, Postgres, `cp .env.example .env`, `npm install`, `npm run db:migrate` หรือ `db:push`, `npm run db:seed`, `npm run dev`

Deploy: Vercel Root Directory = `nexa` ตาม `DEPLOY.md`

---

## ความสัมพันธ์กับรีโปนี้ (`SounGv/HR-PAYROLL`)

รีโปนี้ตอนสแกนยังว่าง (มีแค่ README)  
โค้ด NEXA ทั้งก้อนอยู่ใน **`SounGv/GV-HR/nexa`** ไม่ได้อยู่ใน `HR-PAYROLL`

PR เดิมในรีโปนี้ (`#1` สาขา `cursor/hr-attendance-app-2e4e`) เป็นเดโมมือถือ GadgetHR แยกชุด ไม่ใช่โค้ด NEXA
