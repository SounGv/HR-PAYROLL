import type {
  Announcement,
  DayRecord,
  Employee,
  HrRequest,
  Payslip,
} from "./types";
import { todayKey } from "./format";

export const me = {
  name: "สมชาย ใจดี",
  nickname: "ชาย",
  employeeId: "GV-1024",
  position: "Senior Product Designer",
  department: "Product",
  company: "Gadgetvilla",
  email: "somchai@gadgetvilla.co.th",
  phone: "081-234-5678",
  startDate: "1 เม.ย. 2565",
  manager: "นภา ศรีสุข",
  shift: {
    name: "กะปกติ",
    start: "08:30",
    end: "17:30",
    break: "12:00–13:00",
  },
  site: {
    name: "สำนักงานใหญ่ สีลม",
    address: "อาคารสินธร ทาวเวอร์ 1 ชั้น 12",
    distance: "12 ม.",
  },
};

export const leaveBalance = [
  { type: "annual" as const, label: "พักร้อน", remain: 8, total: 10, color: "bg-teal-500" },
  { type: "sick" as const, label: "ลาป่วย", remain: 28, total: 30, color: "bg-sky-500" },
  { type: "personal" as const, label: "ลากิจ", remain: 3, total: 3, color: "bg-amber-500" },
  { type: "wfh" as const, label: "WFH", remain: 4, total: 8, color: "bg-violet-500" },
];

export const announcements: Announcement[] = [
  {
    id: "a1",
    title: "ปรับเวลาเข้างานวันศุกร์",
    body: "ตั้งแต่เดือนกันยายน พนักงานออฟฟิศเข้างานได้ถึง 09:00 น. ในวันศุกร์ โดยไม่ถือว่ามาสาย",
    date: "2026-08-25",
    tag: "ประกาศ",
  },
  {
    id: "a2",
    title: "เปิดลงทะเบียนตรวจสุขภาพประจำปี",
    body: "ลงทะเบียนได้ถึง 5 ก.ย. 2569 ที่เมนูเอกสาร > สวัสดิการ ตรวจที่โรงพยาบาลสมิติเวช สีลม",
    date: "2026-08-22",
    tag: "สวัสดิการ",
  },
];

export const directory: Employee[] = [
  { id: "e1", name: "นภา ศรีสุข", nickname: "นภา", position: "Head of Product", department: "Product", initials: "นศ", phone: "081-111-2001" },
  { id: "e2", name: "ธนกฤต วงศ์ดี", nickname: "กฤต", position: "Frontend Engineer", department: "Engineering", initials: "ธว", phone: "081-111-2002" },
  { id: "e3", name: "พิมพ์ชนก แสงทอง", nickname: "พิมพ์", position: "HRBP", department: "People", initials: "พส", phone: "081-111-2003" },
  { id: "e4", name: "วรเมธ ชัยชนะ", nickname: "เมธ", position: "Payroll Specialist", department: "People", initials: "วช", phone: "081-111-2004" },
  { id: "e5", name: "ศิริพร บุญมี", nickname: "ศิริ", position: "Office Manager", department: "Admin", initials: "ศบ", phone: "081-111-2005" },
  { id: "e6", name: "อภิชาติ ตั้งตรง", nickname: "ชาติ", position: "QA Lead", department: "Engineering", initials: "อต", phone: "081-111-2006" },
];

export const payslips: Payslip[] = [
  {
    id: "2026-08",
    month: "2026-08",
    paidOn: "2026-08-28",
    earnings: [
      { label: "เงินเดือน", amount: 45000 },
      { label: "เบี้ยขยัน / ค่าตำแหน่ง", amount: 3000 },
      { label: "ค่าล่วงเวลา", amount: 2450 },
    ],
    deductions: [
      { label: "ประกันสังคม", amount: 750 },
      { label: "ภาษีหัก ณ ที่จ่าย", amount: 1850 },
      { label: "กองทุนสำรองเลี้ยงชีพ", amount: 1350 },
    ],
  },
  {
    id: "2026-07",
    month: "2026-07",
    paidOn: "2026-07-31",
    earnings: [
      { label: "เงินเดือน", amount: 45000 },
      { label: "เบี้ยขยัน / ค่าตำแหน่ง", amount: 3000 },
      { label: "ค่าล่วงเวลา", amount: 1200 },
    ],
    deductions: [
      { label: "ประกันสังคม", amount: 750 },
      { label: "ภาษีหัก ณ ที่จ่าย", amount: 1720 },
      { label: "กองทุนสำรองเลี้ยงชีพ", amount: 1350 },
    ],
  },
  {
    id: "2026-06",
    month: "2026-06",
    paidOn: "2026-06-30",
    earnings: [
      { label: "เงินเดือน", amount: 45000 },
      { label: "เบี้ยขยัน / ค่าตำแหน่ง", amount: 3000 },
    ],
    deductions: [
      { label: "ประกันสังคม", amount: 750 },
      { label: "ภาษีหัก ณ ที่จ่าย", amount: 1680 },
      { label: "กองทุนสำรองเลี้ยงชีพ", amount: 1350 },
    ],
  },
];

export const seedRequests: HrRequest[] = [
  {
    id: "r1",
    kind: "leave",
    type: "annual",
    from: "2026-09-04",
    to: "2026-09-05",
    days: 2,
    reason: "เดินทางต่างจังหวัดกับครอบครัว",
    status: "pending",
    submittedAt: "2026-08-20T10:12:00",
  },
  {
    id: "r2",
    kind: "ot",
    date: "2026-08-21",
    hours: 2.5,
    reason: "ปิดงานเปิดตัวแอปลูกค้า",
    status: "approved",
    submittedAt: "2026-08-21T19:40:00",
  },
  {
    id: "r3",
    kind: "leave",
    type: "sick",
    from: "2026-08-07",
    to: "2026-08-07",
    days: 1,
    reason: "ไม่สบาย มีใบรับรองแพทย์",
    status: "approved",
    submittedAt: "2026-08-07T08:05:00",
  },
];

export const teamPending = [
  {
    id: "t1",
    name: "ธนกฤต วงศ์ดี",
    type: "ลาพักร้อน",
    detail: "3–4 ก.ย. · 2 วัน",
    when: "รอ 1 วัน",
  },
  {
    id: "t2",
    name: "อภิชาติ ตั้งตรง",
    type: "OT",
    detail: "26 ส.ค. · 3 ชม.",
    when: "รอ 4 ชม.",
  },
];

export const documents = [
  { id: "d1", name: "สัญญาจ้างงาน", group: "เอกสารบุคคล", updated: "12 เม.ย. 2565" },
  { id: "d2", name: "หนังสือรับรองเงินเดือน", group: "หนังสือรับรอง", updated: "1 ส.ค. 2569" },
  { id: "d3", name: "แบบ 50 ทวิ", group: "ภาษี", updated: "ก.พ. 2569" },
  { id: "d4", name: "กรมธรรม์ประกันกลุ่ม", group: "สวัสดิการ", updated: "1 ม.ค. 2569" },
];

export const scheduleWeek = [
  { day: "จ", date: "24", shift: "08:30–17:30", site: "สีลม" },
  { day: "อ", date: "25", shift: "08:30–17:30", site: "สีลม" },
  { day: "พ", date: "26", shift: "08:30–17:30", site: "สีลม" },
  { day: "พฤ", date: "27", shift: "08:30–17:30", site: "สีลม", current: true },
  { day: "ศ", date: "28", shift: "08:30–17:30", site: "สีลม" },
  { day: "ส", date: "29", shift: "วันหยุด", site: "—" },
  { day: "อา", date: "30", shift: "วันหยุด", site: "—" },
];

function buildMonth(): DayRecord[] {
  const today = todayKey();
  const [y, m] = today.split("-").map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const records: DayRecord[] = [];

  for (let d = 1; d <= daysInMonth; d++) {
    const date = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const weekday = new Date(y, m - 1, d).getDay();
    if (date === today) {
      records.push({ date, status: "today", punches: [] });
      continue;
    }
    if (date > today) {
      records.push({ date, status: weekday === 0 || weekday === 6 ? "weekend" : "upcoming", punches: [] });
      continue;
    }
    if (date === "2026-08-12") {
      records.push({ date, status: "holiday", punches: [], note: "วันแม่แห่งชาติ" });
      continue;
    }
    if (weekday === 0 || weekday === 6) {
      records.push({ date, status: "weekend", punches: [] });
      continue;
    }
    if (date === "2026-08-07") {
      records.push({ date, status: "leave", punches: [], note: "ลาป่วย" });
      continue;
    }
    if (date === "2026-08-14") {
      records.push({
        date,
        status: "late",
        lateMinutes: 12,
        punches: [
          { id: "p-late-in", type: "in", at: `${date}T08:42:00`, location: me.site.name },
          { id: "p-late-out", type: "out", at: `${date}T17:36:00`, location: me.site.name },
        ],
      });
      continue;
    }
    if (date === "2026-08-21") {
      records.push({
        date,
        status: "present",
        otHours: 2.5,
        punches: [
          { id: "p-ot-in", type: "in", at: `${date}T08:24:00`, location: me.site.name },
          { id: "p-ot-out", type: "out", at: `${date}T20:05:00`, location: me.site.name },
        ],
      });
      continue;
    }
    records.push({
      date,
      status: "present",
      punches: [
        { id: `in-${date}`, type: "in", at: `${date}T08:21:00`, location: me.site.name },
        { id: `out-${date}`, type: "out", at: `${date}T17:34:00`, location: me.site.name },
      ],
    });
  }
  return records;
}

export const monthRecords: DayRecord[] = buildMonth();
