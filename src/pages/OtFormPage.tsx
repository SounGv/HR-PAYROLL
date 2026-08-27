import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { todayKey } from "../lib/format";
import { me } from "../lib/mock";
import { useApp } from "../lib/store";
import { TopBar } from "../components/TopBar";

export function OtFormPage() {
  const { addOt } = useApp();
  const navigate = useNavigate();
  const [date, setDate] = useState(todayKey());
  const [hours, setHours] = useState("2");
  const [reason, setReason] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    addOt({ date, hours: Number(hours) || 1, reason: reason || "ทำงานต่อเนื่องจากกะปกติ" });
    navigate("/requests");
  }

  return (
    <div className="pb-8">
      <TopBar title="ขอทำงานล่วงเวลา" back="/requests" />
      <form onSubmit={submit} className="space-y-4 px-4">
        <div className="rounded-2xl bg-white p-4 shadow-card">
          <p className="text-xs text-slate-500">กะปัจจุบัน</p>
          <p className="text-sm font-semibold">
            {me.shift.name} · {me.shift.start}–{me.shift.end}
          </p>
        </div>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-500">วันที่</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-2xl bg-white px-4 py-3 text-sm shadow-card"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-500">จำนวนชั่วโมง</span>
          <input
            type="number"
            min="0.5"
            step="0.5"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="w-full rounded-2xl bg-white px-4 py-3 text-sm shadow-card"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-slate-500">งานที่ทำ</span>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            className="w-full resize-none rounded-2xl bg-white px-4 py-3 text-sm shadow-card outline-none"
            placeholder="อธิบายงานที่ต้องทำต่อหลังเลิกงาน"
          />
        </label>
        <button type="submit" className="w-full rounded-2xl bg-orange-500 py-3.5 text-sm font-semibold text-white">
          ส่งคำขอ OT
        </button>
      </form>
    </div>
  );
}
