# โครงสร้างระบบ NEXA / GV One — ทั้งก้อน

วันที่สแกน: 29 สิงหาคม 2026  
แหล่งโค้ด: `SounGv/GV-HR` โฟลเดอร์ `nexa/`  
สินค้าในแอป: **GV One People Platform**

เอกสารนี้เป็นแผนผังโครงสร้าง ไม่ใช่รายการช่องว่าง (ช่องว่างดูที่ [NEXA_SCAN.md](./NEXA_SCAN.md))

---

## 1. ภาพรวมระบบ

ระบบเดียว deploy ครั้งเดียว: **Next.js 15 App Router** เป็นทั้งหน้าเว็บและ API  
ฐานข้อมูล **PostgreSQL** ผ่าน **Prisma**  
ผู้ใช้เข้าผ่านเว็บบราว์เซอร์ / PWA (มือถือห่อหน้าเดสก์ท็อป + แท็บล่างแยกตามบทบาท)

```mermaid
flowchart TB
  subgraph clients [ผู้ใช้]
    Desktop[เดสก์ท็อป sidebar]
    Mobile[มือถือ PWA + แท็บล่าง]
    LineOA[LINE Official Account]
    Cron[Vercel Cron]
  end

  subgraph next [Next.js 15 — โฟลเดอร์ nexa]
    MW[middleware.ts<br/>JWT + CSRF]
    Pages["app/(app) หน้า 136 หน้า"]
    API["app/api 190 routes"]
    Features[src/features 58 โมดูล]
    Auth[src/lib/auth]
    Lib[src/lib prisma audit LINE AI]
  end

  subgraph data [ข้อมูล]
    PG[(PostgreSQL<br/>64 models / 42 migrations)]
  end

  subgraph ext [ภายนอก]
    Gemini[Google Gemini]
    LineAPI[LINE Messaging API]
    Google[Google OAuth]
    Resend[Resend อีเมล]
    Supabase[Supabase / Vercel]
  end

  Desktop --> MW
  Mobile --> MW
  LineOA --> API
  Cron --> API
  MW --> Pages
  MW --> API
  Pages --> Features
  API --> Features
  Features --> Auth
  Features --> Lib
  Lib --> PG
  Features --> Gemini
  Features --> LineAPI
  Auth --> Google
  Lib --> Resend
  next --> Supabase
```

**ไม่ใช่ไมโครเซอร์วิส** — ทุกโมดูลอยู่ในโปรเซสเดียวกัน แยกกันที่โฟลเดอร์ `src/features/<ชื่อ>`

---

## 2. ชั้นของโค้ด (จากนอกเข้าใน)

| ชั้น | ที่อยู่ | หน้าที่ |
|---|---|---|
| Edge guard | `src/middleware.ts` | ตรวจ JWT, CSRF, กันหน้า public/private |
| หน้าเว็บ | `src/app/(app)/…/page.tsx` | Server Component กั้นสิทธิ์แล้วเรนเดอร์ UI |
| เปลือกแอป | `AppShell` | Sidebar เดสก์ท็อป / แท็บมือถือ / AI panel |
| API | `src/app/api/…/route.ts` | `requirePermission` → Zod → service |
| ธุรกิจ | `src/features/<mod>/service.ts` | Prisma + แจ้งเตือน + audit — ผูก `companyId` จากเซสชัน |
| Auth | `src/lib/auth/*` | JWT, รหัสผ่าน, RBAC, MFA, Google, session |
| ข้อมูล | `prisma/schema.prisma` | multi-tenant, soft delete, audit columns |

ลายโมดูลซ้ำทั้งระบบ (ตัวอย่างลา):

```
หน้า /leave          → features/leave/leave-view.tsx
hooks.ts             → api.ts (fetch /api/leave)
app/api/leave/route  → requirePermission("leave:read|create")
schema.ts (Zod)      → service.ts (Prisma + LINE + audit)
```

---

## 3. โครงสร้างโฟลเดอร์

```
nexa/
├── prisma/                  schema + 42 migrations + seed
├── public/                  PWA (sw.js, manifest, ไอคอน, ฟอนต์ Sarabun)
├── docs/                    mobile-ux-reference.md (ยังไม่ implement ตามม็อก)
├── scripts/                 sync-role-permissions.ts
└── src/
    ├── app/
    │   ├── layout.tsx       ฟอนต์ไทย, PWA, providers
    │   ├── (auth)/          login, register, forgot/reset password
    │   ├── (app)/           ทุกหน้าหลังล็อกอิน + layout กั้นเซสชัน
    │   ├── api/             backend ทั้งระบบ
    │   ├── payslip/[id]     พิมพ์สลิป
    │   ├── verify/payslip   ตรวจสลิปด้วย QR (ไม่ต้องล็อกอิน)
    │   └── offline          หน้า offline ของ PWA
    ├── components/
    │   ├── ui/              shadcn primitives
    │   ├── layout/          sidebar, topbar, bottom nav, กระดิ่ง
    │   ├── mobile/          หน้ามือถือเฉพาะทาง + auto-shell
    │   ├── shared/          DataTable, PageHeader, import center
    │   └── pwa/
    ├── config/              permissions, navigation, mobile routes
    ├── features/            58 โมดูลธุรกิจ
    ├── lib/                 prisma, auth, api envelope, LINE, AI, geo
    ├── hooks/
    └── providers/           theme, react-query, toaster
```

---

## 4. ผู้ใช้ บทบาท สิทธิ์

แกน: **Company → User ↔ Employee**  
ล็อกอินที่ `User` ข้อมูลบุคคลที่ `Employee` (พนักงานบางคนอาจไม่มีบัญชี)

```mermaid
erDiagram
  Company ||--o{ User : has
  Company ||--o{ Employee : has
  Company ||--o{ Role : has
  User ||--o{ UserRole : has
  Role ||--o{ RolePermission : has
  Permission ||--o{ RolePermission : has
  User |o--o| Employee : "userId optional"
  Employee ||--o| Employee : "managerId"
  Employee }o--o| Branch : assigned
  Employee }o--o| Department : assigned
  Employee }o--o| Position : assigned
  Employee }o--o| CostCenter : assigned
```

บทบาทระบบ (seed):

| บทบาท | ใช้ทำอะไร |
|---|---|
| Super Admin | สิทธิ์ `*` ทั้งระบบ |
| HR Manager | บุคคลทั้งหมด รวมเงินเดือน ประเมิน แอดมินยกเว้น |
| Manager | ดูทีม อนุมัติลา/OT ประเมินลูกน้อง |
| Employee | ของตนเอง: เข้างาน ลา OT สลิป เบิก คำขอ |
| Finance | เงินเดือน + ค่าใช้จ่าย + รายงาน |

สิทธิ์เป็นสตริง `โมดูล:คำกรยา` เช่น `leave:approve`, `payroll:export`  
รองรับ wildcard `*` และ `employee:*`  
ตรวจจริงที่ API ด้วย `requirePermission()` — ฝั่ง UI แค่ซ่อนเมนูด้วย `useAuth().can()`

ขอบเขตข้อมูลคำขอ (`scope`): `me` | `team` (ลูกน้องตาม `managerId`) | `all` (HR)

---

## 5. องค์กร (master data)

```
Company
  ├─ Branch          พิกัด + รัศมี geofence + QR เช็คอิน
  ├─ Department      ลำดับชั้น parentId
  │    └─ Position
  ├─ CostCenter
  ├─ Holiday
  ├─ ShiftTemplate → ShiftAssignment → ShiftSwapRequest
  └─ Company policy  โควตาลา, หักมาสาย, เพดานค่ารักษา, เกณฑ์คะแนนประเมิน
```

พนักงานผูกสาขา/แผนก/ตำแหน่ง/ศูนย์ต้นทุน/หัวหน้า และประเภทจ่าย `MONTHLY | DAILY | HOURLY`

---

## 6. โดเมนธุรกิจทั้งหมด

### 6.1 เวลาทำงาน

```mermaid
flowchart LR
  Clock[เข้า/ออกงาน] --> Rec[AttendanceRecord 1 คนต่อวัน]
  Clock --> GPS[GPS + geofence]
  Clock --> QR[สแกน QR สาขา]
  Clock --> Selfie[เซลฟี data URL]
  Clock --> WFH[โหมด WFH ข้ามรั้ว]
  Rec --> Break[พักเบรกคู่เดียวต่อวัน]
  Rec --> Mood[อารมณ์ตอนออกงาน]
  Fix[คำขอแก้เวลา] --> Rec
  Rec --> Payroll[เงินเดือน ถ้าเปิดหักขาด/สาย]
```

สถานะเข้างาน: `PRESENT / LATE / ABSENT / LEAVE`  
นอกสถานที่ต้องมีเหตุผล และสิทธิ์ `attendance:offsite`

### 6.2 ลาและ OT

```mermaid
flowchart TD
  Emp[พนักงานยื่น] --> Leave[LeaveRequest PENDING]
  Emp --> OT[OvertimeRequest PENDING]
  Leave --> Mgr[หัวหน้าอนุมัติ]
  OT --> Mgr
  Mgr -->|approve/reject| Noti[กระดิ่ง + LINE ส่วนตัว]
  Emp --> Group[กลุ่ม LINE hr-alerts]
  Mgr -->|ลาอนุมัติ| Bal[LeaveBalance ตัดโควตา]
  Mgr -->|OT อนุมัติ| Pay[ดึงเข้าคำนวณเงินเดือน]
```

ลาได้ทั้งรายวันและรายชั่วโมง (ป่วย/กิจ)  
โควตาบริษัทตั้งที่ `Company.leaveQuota*` สร้างแถวดุลเมื่ออนุมัติครั้งแรกของปี

### 6.3 เงินเดือน

เมนูหลักซ่อนอยู่ แต่หน้า `/payroll` และ API พร้อมใช้

```
generatePayroll(งวด YYYY-MM)
  → ฐานจ่ายตาม compensationType
  → + OT ที่อนุมัติ
  → − ลาไม่รับค่าจ้าง
  → − มาสาย / ขาด (ถ้านโยบายเปิด)
  → − ประกันสังคม 5% เพดาน 15,000
  → − ภาษีหัก ณ ที่จ่าย 8 ขั้น + ลดหย่อนส่วนบุคคล
  → +/− รายการ HR ปรับเอง (ไม่ถูกลบตอน generate ซ้ำ)
  → DRAFT → PAID รายคน
  → PayrollPeriod ปิดงวดทั้งบริษัท (payroll:approve)
```

สลิป: ดูในแอป / พิมพ์ PDF ในเบราว์เซอร์ / อีเมล HTML / QR ไป `/verify/payslip/[id]` (ไม่โชว์ยอด)

### 6.4 ประเมินผล (โมดูลที่หนาที่สุด)

สองเส้นทางต่อแคมเปญ เลือกอย่างใดอย่างหนึ่ง:

1. **Competency + น้ำหนัก + ประเภทผู้ประเมิน** (SELF / MANAGER / PEER / UPWARD / HR_EXEC)
2. **ฟอร์มเทมเพลต** (Template → Section → Question) แช่ `templateSnapshot` ตอนสร้างรอบ

```mermaid
flowchart TB
  Tpl[EvaluationTemplate] --> Camp[EvaluationCampaign]
  Comp[Competency คลัง] --> Camp
  Sched[ตารางอัตโนมัติ cron] --> Camp
  Camp --> Part[EvaluationParticipant ต่อพนักงาน]
  Part --> Resp[EvaluationResponse ต่อผู้ประเมิน]
  Resp --> Score[คะแนนถ่วงน้ำหนัก + แบนด์]
  Score --> Cal[Calibration + 9-box]
  Score --> Dev[DevelopmentPlan ถ้าคะแนนต่ำ]
  Score --> Succ[SuccessionPlan]
```

แบนด์คะแนนอ่านจาก `Company.evalThreshold*` แล้วแช่ที่ participant ตอน finalize  
เปิดรอบ ACTIVE → แจ้งผู้ประเมินในแอป + LINE

### 6.5 เบิกจ่ายและสวัสดิการ

| ชนิด | โมเดล | สถานะหลัก |
|---|---|---|
| ค่าใช้จ่ายทั่วไป | `ExpenseClaim` | ยื่น → อนุมัติ → จ่าย |
| ค่ารักษา | `ExpenseClaim` หมวด medical | เพดานปี + เงื่อนไขอายุงาน |
| กู้บริษัท | `CompanyLoanRequest` | อนุมัติ แล้วผ่อนหักในสลิป |

### 6.6 คนเข้า–ออกองค์กร

- พนักงาน + เอกสาร + สร้างบัญชีผู้ใช้
- สรรหา: `JobPosting` → `Candidate` (stage pipeline)
- ทรัพย์สินมอบหมาย
- นำเข้า Excel: พนักงาน / เวลา / KPI / ประเมิน / เงินเดือน (`/import`)

### 6.7 สื่อสารและคำขอทั่วไป

- ประกาศ, แจ้งเตือนในแอป, นัดประชุม, ปฏิทิน, อบรม, ให้กำลังใจ (recognition)
- `ApprovalWorkflow` / `ApprovalRequest` = เอกสารอนุมัติหลายขั้นที่ HR ตั้งเอง (แยกจากลา/OT ซึ่งเดินสายหัวหน้าตรง)

### 6.8 ระบบและเชื่อมต่อ

- บริษัท, สาขา, ศูนย์ต้นทุน, บทบาท/สิทธิ์, audit log
- LINE OA + กลุ่ม `hr-alerts`
- AI Gemini (function calling กับข้อมูล HR จริง, จำกัดด้วย `AiAccessGrant`)
- Integration Hub: LINE (ต่อแล้ว), TR Cloud ERP (descriptor ยังไม่ซิงก์จริง)

---

## 7. แผนที่หน้าเว็บ (สารบัญผลิตภัณฑ์)

กลุ่มเมนูจาก `src/config/navigation.ts` — ทุกอัน `ready: true`

| กลุ่ม | หน้า |
|---|---|
| ภาพรวม | Dashboard, ปฏิทิน, AI, แจ้งเตือน, คู่มือ (HR) |
| เวลาทำงาน | เข้า-ออกงาน, แก้เวลา, มาสาย/ขาด, กะ, วันหยุด |
| การลาและคำขอ | ยื่นลา, คิวอนุมัติ, ประวัติลา, OT |
| พนักงาน | รายชื่อ, แผนก/ตำแหน่ง, โครงสร้าง, สรรหา, ทรัพย์สิน, สาขา |
| ประเมินและพัฒนา | ประเมิน, KPI, ประชุม, อบรม |
| เบิกจ่าย | ค่าใช้จ่าย, รักษา, กู้, ประวัติ, รายงานสวัสดิการ |
| รายงาน | เข้างาน, ลา, ประเมิน, ศูนย์รายงาน, ประกาศ |
| ข้อมูลระบบ | นำเข้า, ประวัตินำเข้า (audit) |
| ระบบ | บริษัท, ศูนย์ต้นทุน, พื้นที่เช็คอิน, เวิร์กโฟลว์, เชื่อมต่อ, แอดมิน |

เงินเดือนมีหน้าแต่**ไม่ได้อยู่ใน sidebar** (ซ่อนตามนโยบาย rollout)

มือถือแท็บล่าง 5 ช่อง แยกตามชั้นสิทธิ์:

- พนักงาน: หน้าหลัก · ปฏิทิน · คำขอ · ประเมิน · โปรไฟล์
- หัวหน้า: หน้าหลัก · ทีม · อนุมัติ · ประเมิน · โปรไฟล์
- HR: Dashboard · พนักงาน · คำขอ · รายงาน · โปรไฟล์

หน้าที่มีเลย์เอาต์มือถือเฉพาะ: dashboard, attendance, leave, requests, payroll, performance, profile, services ที่เหลือห่อด้วย auto-shell

---

## 8. แผนที่ API (190 routes จัดกลุ่ม)

```
/api/auth/*              login logout refresh me register
                         google MFA sessions change/forgot/reset password
/api/profile             โปรไฟล์ตนเอง + รหัสผูก LINE
/api/employees           CRUD, บัญชี, เอกสาร, competency, import
/api/org                 แผนก ตำแหน่ง options
/api/branches            สาขา + QR
/api/cost-centers
/api/company             โปรไฟล์บริษัท + นโยบาย
/api/attendance          today clock-in/out break geofence import
/api/attendance/corrections
/api/leave               list create decide cancel balances
/api/overtime            list create decide cancel
/api/shifts              templates assignments swap
/api/holidays
/api/payroll             generate list adjust pay close-period import email
/api/campaigns           รอบประเมิน ผู้เข้าร่วม ตอบแบบ finalize clone dashboard
/api/evaluation-templates
/api/evaluation-schedules + /api/cron/evaluation-schedules
/api/competencies + categories + matrix
/api/calibration         sessions nine-box
/api/performance         รีวิวแบบเดิม + import + สรุปแผนก
/api/development-plans
/api/succession
/api/kpi
/api/expenses + medical-summary
/api/company-loans
/api/assets
/api/recruitment         jobs candidates
/api/training
/api/meetings
/api/calendar
/api/workflows
/api/announcements
/api/notifications       list read broadcast
/api/recognition
/api/reports
/api/admin               users roles audit-logs AI access
/api/ai                  chat status campaign/template designer
/api/integrations/line/webhook
```

รูปแบบคำตอบรวมที่ `src/lib/api/response.ts`: `{ data, error }`  
Runtime ของ route ที่แตะ Prisma/crypto เป็น `"nodejs"` ไม่ใช่ Edge

---

## 9. การล็อกอินและการไหลของคำขอ

```mermaid
sequenceDiagram
  participant B as เบราว์เซอร์
  participant MW as middleware
  participant API as route handler
  participant S as service
  participant DB as Postgres
  participant L as LINE

  B->>MW: cookie access + CSRF header
  alt ไม่มีโทเค็น
    MW-->>B: ไป /login หรือ 401
  end
  MW->>API: ผ่าน
  API->>API: requirePermission("leave:create")
  API->>API: Zod parse body
  API->>S: createLeave(companyId จากเซสชัน)
  S->>DB: insert + audit
  S->>DB: createNotification
  S->>L: push ถ้ามี lineUserId / กลุ่ม hr-alerts
  API-->>B: { data }
```

Auth โดยย่อ:

- Access JWT 15 นาที ใน cookie httpOnly
- Refresh 14 วัน เก็บแฮช SHA-256 หมุนได้ เพิกถอนได้
- CSRF double-submit บนเมธอดที่เปลี่ยนข้อมูล
- MFA TOTP + recovery codes
- Google OAuth ลิงก์บัญชีที่มีอยู่เท่านั้น
- ล็อกบัญชีเมื่อล้มเหลวซ้ำ (`failedLoginAttempts` / `lockedUntil`)

หน้า public: login, register, forgot/reset, offline, `/verify/*`, webhook LINE, cron, auth API ที่ระบุใน middleware

---

## 10. การแจ้งเตือน (ในแอป + LINE)

จุดรวม: `createNotification()` ใน `features/notification/service.ts`

1. บันทึกแถว `Notification` (กระดิ่งในแอป) — แหล่งความจริง  
2. ถ้ามี Messaging API + พนักงานผูก LINE → `pushLineMessage`  
3. บางเหตุการณ์ยิงกลุ่ม `broadcastToLineGroups(companyId, "hr-alerts")`

ผูก LINE: โปรไฟล์สร้างรหัส 6 ตัว → พนักงานพิมพ์ในแชท OA → webhook เก็บ `lineUserId`  
บอทถูกเชิญเข้ากลุ่ม → เก็บ `LineGroupTarget` (ตอนนี้ผูกบริษัทแรก เพราะ LINE ไม่ส่ง companyId)

ใครถูกแจ้งเรื่องอะไร:

| เหตุการณ์ | ในแอป/LINE ส่วนตัว | กลุ่ม HR |
|---|---|---|
| ยื่นลา / OT | หัวหน้า | มี |
| อนุมัติ/ปฏิเสธ ลา OT | พนักงานที่ยื่น | ไม่ |
| แก้เวลาเข้างาน | หัวหน้า / ผู้ยื่นเมื่อตัดสิน | — |
| เปิดรอบประเมิน | ผู้ประเมินทุกคน | มี |
| เชิญประเมินเพิ่ม | คนที่ถูกเชิญ | — |
| คะแนนต่ำเร่งด่วน | หัวหน้า + HR | — |
| นัดประชุม / กู้เงิน | ผู้เกี่ยวข้อง | — |
| HR broadcast | คนที่เลือก | — |

---

## 11. โมเดลฐานข้อมูล 64 ตาราง (จัดกลุ่ม)

**แกน:** Company, Branch, Department, CostCenter, Position, User, Role, Permission, RolePermission, UserRole, Employee, AuditLog

**ล็อกอิน:** RefreshToken, PasswordResetToken, TwoFactorRecoveryCode

**เวลา:** Holiday, AttendanceRecord, AttendanceCorrectionRequest, ShiftTemplate, ShiftAssignment, ShiftSwapRequest

**ลา/OT:** LeaveRequest, LeaveBalance, OvertimeRequest

**เงิน:** PayrollRecord, PayrollPeriod, ExpenseClaim, CompanyLoanRequest, EmployeeDocument

**ประเมิน:** CompetencyCategory, Competency, PositionCompetencyRequirement, EmployeeCompetencyLevel, EvaluationCampaign, EvaluationCampaignCompetency, EvaluationParticipant, EvaluationResponse, EvaluationTemplate, EvaluationTemplateSection, EvaluationTemplateQuestion, EvaluationScheduleTemplate, EvaluationScheduleCompetency, CalibrationSession, PerformanceReview, DevelopmentPlan, DevelopmentItem, SuccessionPlan, SuccessionCandidate, Goal

**คนและทรัพย์:** JobPosting, Candidate, Asset, Recognition, TrainingCourse, TrainingEnrollment, Meeting, MeetingAttendee, CalendarEvent, Announcement, Notification

**กระบวนการ:** ApprovalWorkflow, ApprovalRequest, AiAccessGrant, LineGroupTarget

กฎร่วมทุกตารางธุรกิจ: UUID, `companyId`, `createdAt/updatedAt/createdById/updatedById`, `deletedAt` soft delete

---

## 12. สแตกเทคโนโลยี

| ชั้น | ของที่ใช้ |
|---|---|
| UI | React 19, Tailwind v4, shadcn/Base UI, TanStack Query/Table, RHF + Zod, Recharts, Leaflet, Framer Motion |
| แอป | Next.js 15.5 App Router, Turbopack |
| ข้อมูล | Prisma 6, PostgreSQL |
| Auth | jose JWT, bcryptjs, otpauth, Google OAuth |
| ไฟล์/นำเข้า | xlsx, jspdf (พิมพ์ฝั่งเบราว์เซอร์) |
| สแกน | jsqr (กล้อง), qrcode (สร้าง QR) |
| AI | `@google/generative-ai` (Gemini) — `.env.example` ยังเขียน Anthropic ผิด |
| ข้อความ | LINE Messaging API, Resend |
| ตัวอักษร | IBM Plex Sans Thai + Sora + Sarabun |

ประกาศใน env แต่**ยังไม่มีโค้ด:** Redis, Cloudflare R2, Microsoft OAuth

---

## 13. Deploy และรัน

ตาม `DEPLOY.md`: **Vercel** Root Directory = `nexa` + **Supabase**  
`DATABASE_URL` = pooler พอร์ต 6543, `DIRECT_URL` = พอร์ต 5432 สำหรับ migrate

บัญชีเดโมหลัง seed (รหัส `Password123!`):  
`admin@nexa.co.th` · `hr@nexa.co.th` · `manager@nexa.co.th` · `employee@nexa.co.th` · `finance@nexa.co.th`

---

## 14. สิ่งที่โครงสร้างนี้จงใจไม่แยก

- ไม่มีเซิร์ฟเวอร์แยก, ไม่มีคิวงาน, ไม่มี Redis cache ในโค้ด
- ลา/OT อนุมัติที่หัวหน้าตรง ๆ ไม่ผ่าน `ApprovalWorkflow` (เวิร์กโฟลว์ทั่วไปเป็นโมดูลคนละชุด)
- เงินเดือนไม่โชว์ในเมนูหลักแม้โครงสร้างข้อมูลพร้อม
- มือถือยังไม่ใช่แอป 5 แท็บตามม็อกใน `docs/mobile-ux-reference.md` ทั้งหมด — ใช้แท็บตามบทบาท + ห่อหน้าเดสก์ท็อป
- หมายเหตุใน webhook LINE: การเก็บกลุ่มสมมุติ **บริษัทเดียว** ยังไม่เลือก tenant จาก event
