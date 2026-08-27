import { Link } from "react-router-dom";
import {
  Bell,
  CalendarClock,
  ChevronRight,
  FileStack,
  LogOut,
  Shield,
  UserRound,
  Users,
} from "lucide-react";
import { me } from "../lib/mock";
import { useApp } from "../lib/store";
import { TopBar } from "../components/TopBar";
import { Card } from "../components/ui";

const menus = [
  { to: "/me/info", label: "ข้อมูลส่วนตัว", icon: UserRound },
  { to: "/schedule", label: "กะงานของฉัน", icon: CalendarClock },
  { to: "/documents", label: "เอกสารของฉัน", icon: FileStack },
  { to: "/directory", label: "สมุดรายชื่อ", icon: Users },
  { to: "/notifications", label: "การแจ้งเตือน", icon: Bell },
  { to: "/approvals", label: "คิวอนุมัติ (หัวหน้างาน)", icon: Shield },
];

export function ProfilePage() {
  const { managerMode, setManagerMode } = useApp();

  return (
    <div className="pb-6">
      <TopBar title="ฉัน" />
      <div className="space-y-4 px-4">
        <Card className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-700 text-lg font-bold text-white">
            สช
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-base font-semibold">{me.name}</p>
            <p className="text-xs text-slate-500">
              {me.employeeId} · {me.position}
            </p>
            <p className="text-xs text-slate-500">{me.department} · {me.company}</p>
          </div>
        </Card>

        <Card className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">โหมดหัวหน้างาน</p>
            <p className="text-xs text-slate-500">เปิดเพื่อดูคิวอนุมัติทีม</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={managerMode}
            onClick={() => setManagerMode(!managerMode)}
            className={[
              "relative h-7 w-12 rounded-full transition",
              managerMode ? "bg-brand-600" : "bg-slate-200",
            ].join(" ")}
          >
            <span
              className={[
                "absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition",
                managerMode ? "left-5" : "left-0.5",
              ].join(" ")}
            />
          </button>
        </Card>

        <Card padded={false}>
          {menus.map((item, i) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={[
                  "flex items-center gap-3 px-4 py-3.5",
                  i ? "border-t border-slate-100" : "",
                ].join(" ")}
              >
                <Icon className="h-4.5 w-4.5 h-5 w-5 text-slate-500" />
                <span className="flex-1 text-sm font-medium">{item.label}</span>
                <ChevronRight className="h-4 w-4 text-slate-300" />
              </Link>
            );
          })}
        </Card>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3 text-sm font-semibold text-rose-600 shadow-card"
        >
          <LogOut className="h-4 w-4" /> ออกจากระบบ (เดโม)
        </button>
      </div>
    </div>
  );
}

export function PersonalInfoPage() {
  const rows = [
    ["ชื่อ-สกุล", me.name],
    ["ชื่อเล่น", me.nickname],
    ["รหัสพนักงาน", me.employeeId],
    ["ตำแหน่ง", me.position],
    ["แผนก", me.department],
    ["หัวหน้างาน", me.manager],
    ["อีเมล", me.email],
    ["โทรศัพท์", me.phone],
    ["วันเริ่มงาน", me.startDate],
  ];
  return (
    <div className="pb-8">
      <TopBar title="ข้อมูลส่วนตัว" back="/me" />
      <Card className="mx-4" padded={false}>
        {rows.map(([k, v], i) => (
          <div key={k} className={["flex justify-between gap-4 px-4 py-3 text-sm", i ? "border-t border-slate-100" : ""].join(" ")}>
            <span className="text-slate-500">{k}</span>
            <span className="text-right font-medium">{v}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}
