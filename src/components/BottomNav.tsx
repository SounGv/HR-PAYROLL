import { NavLink, useLocation } from "react-router-dom";
import {
  Home,
  Clock3,
  ClipboardList,
  Wallet,
  UserRound,
} from "lucide-react";
import { useApp, todayRecord, nextPunch, isWorking } from "../lib/store";

const tabs = [
  { to: "/", label: "หน้าหลัก", icon: Home, end: true },
  { to: "/time", label: "ลงเวลา", icon: Clock3 },
  { to: "/requests", label: "คำขอ", icon: ClipboardList },
  { to: "/pay", label: "เงินเดือน", icon: Wallet },
  { to: "/me", label: "ฉัน", icon: UserRound },
];

export function BottomNav() {
  const { records } = useApp();
  const today = todayRecord(records);
  const working = isWorking(today);
  const next = nextPunch(today);
  const location = useLocation();
  const timeActive = location.pathname.startsWith("/time");

  return (
    <nav className="relative z-20 border-t border-slate-200/80 bg-white/95 px-2 pb-[max(8px,var(--safe-bottom))] pt-1 backdrop-blur">
      <div className="grid grid-cols-5 items-end">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isTime = tab.to === "/time";
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                [
                  "flex flex-col items-center gap-0.5 py-1 text-[11px] font-medium",
                  isTime ? "relative -top-3" : "",
                  isActive || (isTime && timeActive) ? "text-brand-700" : "text-slate-400",
                ].join(" ")
              }
            >
              {isTime ? (
                <span
                  className={[
                    "grid h-12 w-12 place-items-center rounded-2xl text-white shadow-punch",
                    working ? "bg-gradient-to-br from-orange-500 to-amber-500" : "bg-gradient-to-br from-teal-500 to-brand-700",
                  ].join(" ")}
                >
                  <Clock3 className="h-6 w-6" strokeWidth={2.2} />
                </span>
              ) : (
                <Icon className="h-5 w-5" strokeWidth={2.1} />
              )}
              <span>{isTime ? (next === "out" ? "ออกงาน" : "เข้างาน") : tab.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
