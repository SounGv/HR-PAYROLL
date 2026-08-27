import { Link } from "react-router-dom";
import { CalendarDays, Plus, Timer } from "lucide-react";
import { formatDate, leaveLabels } from "../lib/format";
import { leaveBalance } from "../lib/mock";
import { useApp } from "../lib/store";
import { TopBar } from "../components/TopBar";
import { Card, StatusPill } from "../components/ui";
import type { RequestStatus } from "../lib/types";

const tone: Record<RequestStatus, { label: string; tone: "amber" | "green" | "red" }> = {
  pending: { label: "รออนุมัติ", tone: "amber" },
  approved: { label: "อนุมัติแล้ว", tone: "green" },
  rejected: { label: "ไม่อนุมัติ", tone: "red" },
};

export function RequestsPage() {
  const { requests } = useApp();

  return (
    <div className="pb-4">
      <TopBar title="คำขอ" subtitle="ลา · OT · เอกสาร" />
      <div className="space-y-4 px-4">
        <div className="grid grid-cols-2 gap-2">
          <Link to="/leave/new" className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-700">
              <CalendarDays className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">ขอลา</p>
              <p className="text-xs text-slate-500">พักร้อน / ป่วย / กิจ</p>
            </div>
          </Link>
          <Link to="/ot/new" className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-orange-700">
              <Timer className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">ขอ OT</p>
              <p className="text-xs text-slate-500">ล่วงเวลา</p>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {leaveBalance.map((b) => (
            <Card key={b.type} className="px-2 py-3 text-center">
              <p className="text-lg font-bold num">{b.remain}</p>
              <p className="text-[11px] text-slate-500">{b.label}</p>
            </Card>
          ))}
        </div>

        <div className="space-y-2">
          {requests.map((r) => (
            <Card key={r.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">
                    {r.kind === "leave" ? leaveLabels[r.type] : "ทำงานล่วงเวลา"}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {r.kind === "leave"
                      ? `${formatDate(r.from)} – ${formatDate(r.to)} · ${r.days} วัน`
                      : `${formatDate(r.date)} · ${r.hours} ชม.`}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{r.reason}</p>
                </div>
                <StatusPill tone={tone[r.status].tone}>{tone[r.status].label}</StatusPill>
              </div>
            </Card>
          ))}
        </div>

        <Link
          to="/leave/new"
          className="flex items-center justify-center gap-2 rounded-2xl bg-brand-700 py-3 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> สร้างคำขอลา
        </Link>
      </div>
    </div>
  );
}
