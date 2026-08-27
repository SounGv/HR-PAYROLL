import { Link } from "react-router-dom";
import {
  Bell,
  CalendarDays,
  Camera,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  FileText,
  FolderOpen,
  MapPin,
  Timer,
  Users,
  Wallet,
} from "lucide-react";
import { announcements, leaveBalance, me } from "../lib/mock";
import { formatTime, todayKey } from "../lib/format";
import { isDone, isOnBreak, isWorking, nextPunch, todayRecord, useApp } from "../lib/store";
import { Card, SectionLabel, StatusPill } from "../components/ui";

const actions = [
  { to: "/time", label: "เข้างาน", icon: Clock3, tone: "bg-teal-50 text-teal-700" },
  { to: "/leave/new", label: "ขอลา", icon: CalendarDays, tone: "bg-sky-50 text-sky-700" },
  { to: "/ot/new", label: "ขอ OT", icon: Timer, tone: "bg-orange-50 text-orange-700" },
  { to: "/pay", label: "สลิปเงินเดือน", icon: Wallet, tone: "bg-emerald-50 text-emerald-700" },
  { to: "/time/history", label: "ประวัติลงเวลา", icon: ClipboardCheck, tone: "bg-violet-50 text-violet-700" },
  { to: "/documents", label: "เอกสาร", icon: FolderOpen, tone: "bg-slate-100 text-slate-700" },
  { to: "/approvals", label: "อนุมัติ", icon: FileText, tone: "bg-amber-50 text-amber-700" },
  { to: "/directory", label: "สมุดรายชื่อ", icon: Users, tone: "bg-rose-50 text-rose-700" },
];

export function HomePage() {
  const { records, requests, clock, managerMode } = useApp();
  const today = todayRecord(records);
  const next = nextPunch(today);
  const working = isWorking(today);
  const onBreak = isOnBreak(today);
  const done = isDone(today);
  const hour = clock.getHours();
  const hello = hour < 12 ? "สวัสดีตอนเช้า" : hour < 18 ? "สวัสดีช่วงบ่าย" : "สวัสดีตอนเย็น";
  const pending = requests.filter((r) => r.status === "pending").length;
  const worked = records.filter((r) => r.status === "present" || r.status === "late").length;
  const late = records.filter((r) => r.status === "late").length;
  const ot = records.reduce((sum, r) => sum + (r.otHours ?? 0), 0);

  const statusLabel = onBreak
    ? "กำลังพักเบรก"
    : working
      ? "กำลังทำงาน"
      : done
        ? "ออกงานแล้ว"
        : "ยังไม่เข้างาน";
  const statusTone = onBreak ? "amber" : working ? "green" : done ? "slate" : "teal";

  return (
    <div className="pb-4">
      <div className="bg-gradient-to-br from-brand-800 via-brand-700 to-teal-600 px-5 pb-16 pt-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-teal-100">{me.company} · {me.employeeId}</p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight">
              {hello}, {me.nickname}
            </h1>
            <p className="text-sm text-teal-100">{me.position}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/notifications"
              className="relative grid h-10 w-10 place-items-center rounded-full bg-white/15"
              aria-label="การแจ้งเตือน"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-400" />
            </Link>
            <Link
              to="/me"
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-sm font-bold text-brand-800"
            >
              สช
            </Link>
          </div>
        </div>
      </div>

      <div className="-mt-10 space-y-4 px-4">
        <Link to="/time">
          <Card className="relative overflow-hidden">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-medium text-slate-500">วันนี้ · {me.shift.name}</p>
                  <StatusPill tone={statusTone}>{statusLabel}</StatusPill>
                </div>
                <p className="mt-1 text-2xl font-bold tracking-tight num">{formatTime(clock.toISOString())}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {me.site.name} · กะ {me.shift.start}–{me.shift.end}
                </p>
              </div>
              <div
                className={[
                  "grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white",
                  next === "out"
                    ? "bg-gradient-to-br from-orange-500 to-amber-500"
                    : "bg-gradient-to-br from-teal-500 to-brand-700",
                ].join(" ")}
              >
                {next === "in" ? <Camera className="h-6 w-6" /> : <Clock3 className="h-6 w-6" />}
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold text-brand-700">
              {next === "in" ? "แตะเพื่อเข้างาน" : next === "out" ? "แตะเพื่อออกงาน" : "ดูรายละเอียดลงเวลา"}
              <ChevronRight className="ml-0.5 inline h-4 w-4" />
            </p>
          </Card>
        </Link>

        <div>
          <SectionLabel>เมนูลัด · แอป HR</SectionLabel>
          <div className="grid grid-cols-4 gap-2">
            {actions.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-white px-1 py-3 shadow-card"
                >
                  <span className={`grid h-10 w-10 place-items-center rounded-xl ${item.tone}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-center text-[11px] font-medium leading-tight text-slate-700">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {pending > 0 || managerMode ? (
          <Link to={managerMode ? "/approvals" : "/requests"}>
            <Card className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {managerMode ? "คิวอนุมัติทีม" : "คำขอของฉัน"}
                </p>
                <p className="text-xs text-slate-500">
                  {managerMode ? "มีรายการรอคุณพิจารณา" : `${pending} รายการรออนุมัติ`}
                </p>
              </div>
              <StatusPill tone="amber">รอตรวจ</StatusPill>
            </Card>
          </Link>
        ) : null}

        <div>
          <SectionLabel>เดือนนี้</SectionLabel>
          <div className="grid grid-cols-3 gap-2">
            <Stat label="มาทำงาน" value={`${worked}`} unit="วัน" />
            <Stat label="มาสาย" value={`${late}`} unit="วัน" />
            <Stat label="OT" value={ot.toFixed(1)} unit="ชม." />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between px-1">
            <h2 className="text-xs font-semibold tracking-wide text-slate-500">สิทธิ์คงเหลือ</h2>
            <Link to="/leave/new" className="text-xs font-semibold text-brand-700">
              ขอลา
            </Link>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {leaveBalance.map((b) => (
              <Card key={b.type} className="px-2 py-3 text-center">
                <p className="text-lg font-bold num text-slate-900">{b.remain}</p>
                <p className="text-[11px] text-slate-500">{b.label}</p>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>ประกาศ</SectionLabel>
          <div className="space-y-2">
            {announcements.map((a) => (
              <Link key={a.id} to={`/announcements/${a.id}`}>
                <Card>
                  <StatusPill tone="teal">{a.tag}</StatusPill>
                  <p className="mt-2 text-sm font-semibold text-slate-900">{a.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{a.body}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <p className="px-1 text-center text-[11px] text-slate-400">
          ข้อมูลเดโม · {todayKey()}
        </p>
      </div>
    </div>
  );
}

function Stat({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <Card className="text-center">
      <p className="text-xl font-bold num text-slate-900">
        {value}
        <span className="ml-0.5 text-xs font-medium text-slate-400">{unit}</span>
      </p>
      <p className="mt-0.5 text-[11px] text-slate-500">{label}</p>
    </Card>
  );
}
