import { useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Check, MapPin, Timer } from "lucide-react";
import { me } from "../lib/mock";
import { formatTime, punchLabels, todayKey } from "../lib/format";
import {
  isDone,
  isOnBreak,
  isWorking,
  nextPunch,
  todayRecord,
  useApp,
} from "../lib/store";
import { BellButton, TopBar } from "../components/TopBar";
import { Card, StatusPill } from "../components/ui";
import type { PunchType } from "../lib/types";

export function TimePage() {
  const { records, clock, punch } = useApp();
  const today = todayRecord(records);
  const next = nextPunch(today);
  const working = isWorking(today);
  const onBreak = isOnBreak(today);
  const done = isDone(today);
  const [sheet, setSheet] = useState<PunchType | null>(null);
  const [selfie, setSelfie] = useState(false);

  const cta =
    next === "in"
      ? { label: "เข้างาน", hint: "แตะเพื่อเข้างาน", tone: "in" as const }
      : next === "out"
        ? { label: "ออกงาน", hint: "แตะเพื่อออกงาน", tone: "out" as const }
        : { label: "เข้างาน", hint: "กะถัดไป", tone: "in" as const };

  function confirm() {
    if (!sheet) return;
    punch(sheet);
    setSheet(null);
    setSelfie(false);
  }

  const week = weekStrip(todayKey());

  return (
    <div className="pb-6">
      <TopBar title="ลงเวลาเข้า–ออกงาน" subtitle={me.shift.name} right={<BellButton />} />

      <div className="space-y-4 px-4">
        <div className="flex gap-1.5">
          {week.map((d) => (
            <div
              key={d.key}
              className={[
                "flex min-w-0 flex-1 flex-col items-center rounded-2xl py-2 text-[11px]",
                d.today ? "bg-brand-700 text-white" : "bg-white text-slate-500 shadow-card",
              ].join(" ")}
            >
              <span>{d.label}</span>
              <span className="num mt-0.5 text-sm font-semibold">{d.day}</span>
            </div>
          ))}
        </div>

        <Card className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-50 text-emerald-700">
            <MapPin className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900">{me.site.name}</p>
            <p className="truncate text-xs text-slate-500">
              {me.site.address} · อยู่ในพื้นที่ {me.site.distance}
            </p>
          </div>
          <StatusPill tone="green">GPS OK</StatusPill>
        </Card>

        <div className="flex flex-col items-center py-4">
          <p className="text-xs font-medium text-slate-500">เวลาปัจจุบัน</p>
          <p className="num mt-1 text-5xl font-extrabold tracking-tight text-slate-900">
            {clock.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {clock.toLocaleDateString("th-TH", { weekday: "long", day: "numeric", month: "long" })}
          </p>

          <button
            type="button"
            disabled={done || onBreak}
            onClick={() => setSheet(working ? "out" : "in")}
            className={[
              "relative mt-8 grid h-40 w-40 place-items-center rounded-full text-white",
              cta.tone === "out" ? "punch-pulse out bg-gradient-to-br from-orange-500 to-amber-600 shadow-punchOut" : "punch-pulse bg-gradient-to-br from-teal-400 to-brand-800 shadow-punch",
              done ? "opacity-80" : "",
            ].join(" ")}
          >
            <span className="relative z-10 text-center">
              <span className="block text-lg font-bold">{done ? "ครบแล้ว" : cta.label}</span>
              <span className="mt-1 block text-xs text-white/80">{done ? "ดูประวัติได้ด้านล่าง" : cta.hint}</span>
            </span>
          </button>

          <div className="mt-6 flex gap-2">
            <button
              type="button"
              disabled={!working}
              onClick={() => setSheet("break_start")}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-card disabled:opacity-40"
            >
              พักเบรก
            </button>
            <button
              type="button"
              disabled={!onBreak}
              onClick={() => setSheet("break_end")}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-card disabled:opacity-40"
            >
              กลับเข้างาน
            </button>
          </div>
        </div>

        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">ไทม์ไลน์วันนี้</h2>
            <Link to="/time/history" className="text-xs font-semibold text-brand-700">
              ประวัติทั้งเดือน
            </Link>
          </div>
          {today?.punches.length ? (
            <ol className="space-y-3">
              {today.punches.map((p) => (
                <li key={p.id} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-8 w-8 place-items-center rounded-full bg-teal-50 text-teal-700">
                    <Check className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">{punchLabels[p.type]}</p>
                    <p className="text-xs text-slate-500">{p.location}</p>
                  </div>
                  <span className="num text-sm font-semibold text-slate-700">{formatTime(p.at)}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="py-4 text-center text-sm text-slate-500">ยังไม่มีการลงเวลาวันนี้</p>
          )}
        </Card>

        <Link to="/ot/new">
          <Card className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-orange-50 text-orange-600">
              <Timer className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold">ทำงานล่วงเวลา?</p>
              <p className="text-xs text-slate-500">ส่งคำขอ OT ให้หัวหน้าอนุมัติ</p>
            </div>
          </Card>
        </Link>
      </div>

      {sheet ? (
        <div className="absolute inset-0 z-40 flex items-end bg-slate-900/40">
          <div className="w-full rounded-t-3xl bg-white p-5 pb-8">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-200" />
            <h3 className="text-lg font-semibold">ยืนยัน{punchLabels[sheet]}</h3>
            <p className="mt-1 text-sm text-slate-500">
              ระบบจะบันทึกเวลา, พิกัด GPS และรูปเซลฟีตามนโยบายบริษัท
            </p>
            <button
              type="button"
              onClick={() => setSelfie(true)}
              className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-left"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-slate-500 shadow-sm">
                {selfie ? <Check className="h-5 w-5 text-emerald-600" /> : <Camera className="h-5 w-5" />}
              </span>
              <span>
                <span className="block text-sm font-semibold">{selfie ? "ถ่ายเซลฟีแล้ว" : "ถ่ายเซลฟียืนยันตัวตน"}</span>
                <span className="text-xs text-slate-500">เดโม · ไม่ใช้กล้องจริง</span>
              </span>
            </button>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setSheet(null);
                  setSelfie(false);
                }}
                className="flex-1 rounded-2xl bg-slate-100 py-3 text-sm font-semibold text-slate-700"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={confirm}
                className="flex-1 rounded-2xl bg-brand-700 py-3 text-sm font-semibold text-white"
              >
                ยืนยัน{punchLabels[sheet]}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function weekStrip(today: string) {
  const date = new Date();
  const labels = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];
  const start = new Date(date);
  start.setDate(date.getDate() - date.getDay());
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return {
      key,
      label: labels[i],
      day: d.getDate(),
      today: key === today,
    };
  });
}
