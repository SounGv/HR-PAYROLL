import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { leaveBalance } from "../lib/mock";
import { leaveLabels, todayKey } from "../lib/format";
import { useApp } from "../lib/store";
import { TopBar } from "../components/TopBar";
import type { LeaveType } from "../lib/types";

export function LeaveFormPage() {
  const { addLeave } = useApp();
  const navigate = useNavigate();
  const today = todayKey();
  const [type, setType] = useState<LeaveType>("annual");
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);
  const [reason, setReason] = useState("");

  function daysBetween(): number {
    const a = new Date(from);
    const b = new Date(to);
    const diff = Math.round((b.getTime() - a.getTime()) / 86400000);
    return Math.max(1, diff + 1);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    addLeave({ type, from, to, days: daysBetween(), reason: reason || "—" });
    navigate("/requests");
  }

  return (
    <div className="pb-8">
      <TopBar title="ขอลา" back="/requests" />
      <form onSubmit={submit} className="space-y-4 px-4">
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(leaveLabels) as LeaveType[]).map((key) => {
            const bal = leaveBalance.find((b) => b.type === key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => setType(key)}
                className={[
                  "rounded-2xl border px-3 py-3 text-left",
                  type === key ? "border-brand-600 bg-teal-50" : "border-transparent bg-white shadow-card",
                ].join(" ")}
              >
                <p className="text-sm font-semibold">{leaveLabels[key]}</p>
                <p className="text-[11px] text-slate-500">เหลือ {bal?.remain} วัน</p>
              </button>
            );
          })}
        </div>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-500">ตั้งแต่วันที่</span>
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full rounded-2xl border-0 bg-white px-4 py-3 text-sm shadow-card"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-500">ถึงวันที่</span>
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full rounded-2xl border-0 bg-white px-4 py-3 text-sm shadow-card"
          />
        </label>
        <p className="text-sm text-slate-600">รวม {daysBetween()} วันทำการ (เดโมนับทุกวัน)</p>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-500">เหตุผล</span>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            placeholder="เช่น ไปต่างจังหวัด / ไม่สบาย"
            className="w-full resize-none rounded-2xl border-0 bg-white px-4 py-3 text-sm shadow-card outline-none"
          />
        </label>
        <button type="submit" className="w-full rounded-2xl bg-brand-700 py-3.5 text-sm font-semibold text-white">
          ส่งคำขอลา
        </button>
      </form>
    </div>
  );
}
