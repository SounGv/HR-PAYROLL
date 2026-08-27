import { useMemo, useState } from "react";
import { formatDate, formatTime, punchLabels } from "../lib/format";
import { useApp } from "../lib/store";
import { TopBar } from "../components/TopBar";
import { Card, StatusPill } from "../components/ui";
import type { AttendanceStatus, DayRecord } from "../lib/types";

const statusTone: Record<AttendanceStatus, { label: string; tone: "green" | "amber" | "red" | "slate" | "teal" | "violet" }> = {
  present: { label: "ปกติ", tone: "green" },
  late: { label: "มาสาย", tone: "amber" },
  absent: { label: "ขาด", tone: "red" },
  leave: { label: "ลา", tone: "violet" },
  weekend: { label: "วันหยุด", tone: "slate" },
  holiday: { label: "นักขัตฤกษ์", tone: "teal" },
  today: { label: "วันนี้", tone: "teal" },
  upcoming: { label: "ยังไม่ถึง", tone: "slate" },
};

const weekDays = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

export function AttendancePage() {
  const { records } = useApp();
  const [selected, setSelected] = useState<string | null>(null);
  const current = records[0]?.date ?? "";
  const [y, m] = current.split("-").map(Number);
  const first = new Date(y, m - 1, 1);
  const startPad = first.getDay();
  const daysInMonth = new Date(y, m, 0).getDate();
  const byDate = useMemo(() => new Map(records.map((r) => [r.date, r])), [records]);
  const picked = selected ? byDate.get(selected) : undefined;

  const cells: (DayRecord | null)[] = [
    ...Array.from({ length: startPad }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => {
      const key = `${y}-${String(m).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
      return byDate.get(key) ?? null;
    }),
  ];

  return (
    <div className="pb-8">
      <TopBar title="ประวัติลงเวลา" subtitle="ปฏิทินรายเดือน" back="/" />
      <div className="space-y-4 px-4">
        <div className="flex flex-wrap gap-2">
          <Legend color="bg-emerald-500" label="ปกติ" />
          <Legend color="bg-amber-400" label="มาสาย" />
          <Legend color="bg-violet-500" label="ลา" />
          <Legend color="bg-teal-500" label="นักขัตฤกษ์" />
        </div>
        <Card>
          <div className="mb-3 grid grid-cols-7 text-center text-[11px] font-semibold text-slate-400">
            {weekDays.map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-2">
            {cells.map((day, i) => {
              if (!day) return <div key={`e-${i}`} />;
              const n = Number(day.date.slice(-2));
              const dot =
                day.status === "late"
                  ? "bg-amber-400"
                  : day.status === "leave"
                    ? "bg-violet-500"
                    : day.status === "holiday"
                      ? "bg-teal-500"
                      : day.status === "present"
                        ? "bg-emerald-500"
                        : day.status === "today"
                          ? "bg-brand-600"
                          : "bg-transparent";
              const active = selected === day.date;
              return (
                <button
                  key={day.date}
                  type="button"
                  onClick={() => setSelected(day.date)}
                  className={[
                    "mx-auto flex h-10 w-10 flex-col items-center justify-center rounded-full text-sm",
                    active ? "bg-brand-700 text-white" : day.status === "today" ? "bg-teal-50 text-brand-800" : "text-slate-800",
                    day.status === "weekend" ? "text-slate-400" : "",
                  ].join(" ")}
                >
                  <span className="num leading-none">{n}</span>
                  <span className={`mt-1 h-1.5 w-1.5 rounded-full ${dot} ${active ? "bg-white" : ""}`} />
                </button>
              );
            })}
          </div>
        </Card>

        {picked ? (
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">{formatDate(picked.date, { weekday: "long" })}</p>
                {picked.note ? <p className="text-xs text-slate-500">{picked.note}</p> : null}
              </div>
              <StatusPill tone={statusTone[picked.status].tone}>{statusTone[picked.status].label}</StatusPill>
            </div>
            {picked.lateMinutes ? (
              <p className="mt-2 text-xs text-amber-700">มาสาย {picked.lateMinutes} นาที</p>
            ) : null}
            {picked.otHours ? (
              <p className="mt-2 text-xs text-orange-700">OT {picked.otHours} ชม.</p>
            ) : null}
            <div className="mt-3 space-y-2">
              {picked.punches.length ? (
                picked.punches.map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">{punchLabels[p.type]}</span>
                    <span className="num font-semibold">{formatTime(p.at)}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">ไม่มีรายการลงเวลา</p>
              )}
            </div>
          </Card>
        ) : (
          <p className="text-center text-sm text-slate-500">แตะวันที่เพื่อดูรายละเอียด</p>
        )}
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
      <span className={`h-2 w-2 rounded-full ${color}`} />
      {label}
    </span>
  );
}
