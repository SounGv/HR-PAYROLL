import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { monthRecords, seedRequests, me } from "./mock";
import { todayKey, uid } from "./format";
import type { DayRecord, HrRequest, LeaveRequest, OvertimeRequest, Punch, PunchType } from "./types";

type AppState = {
  records: DayRecord[];
  requests: HrRequest[];
  managerMode: boolean;
  toast: string | null;
  clock: Date;
  punch: (type: PunchType) => void;
  addLeave: (input: Omit<LeaveRequest, "id" | "kind" | "status" | "submittedAt">) => void;
  addOt: (input: Omit<OvertimeRequest, "id" | "kind" | "status" | "submittedAt">) => void;
  setRequestStatus: (id: string, status: HrRequest["status"]) => void;
  setManagerMode: (on: boolean) => void;
  clearToast: () => void;
};

const Ctx = createContext<AppState | null>(null);

function loadRecords(): DayRecord[] {
  try {
    const raw = localStorage.getItem("gv-hr-records");
    if (raw) return JSON.parse(raw) as DayRecord[];
  } catch {
    /* ignore */
  }
  return monthRecords;
}

function loadRequests(): HrRequest[] {
  try {
    const raw = localStorage.getItem("gv-hr-requests");
    if (raw) return JSON.parse(raw) as HrRequest[];
  } catch {
    /* ignore */
  }
  return seedRequests;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<DayRecord[]>(loadRecords);
  const [requests, setRequests] = useState<HrRequest[]>(loadRequests);
  const [managerMode, setManagerMode] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [clock, setClock] = useState(() => new Date());

  useEffect(() => {
    const t = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  function persistRecords(next: DayRecord[]) {
    setRecords(next);
    localStorage.setItem("gv-hr-records", JSON.stringify(next));
  }

  function persistRequests(next: HrRequest[]) {
    setRequests(next);
    localStorage.setItem("gv-hr-requests", JSON.stringify(next));
  }

  function punch(type: PunchType) {
    const now = new Date();
    const key = todayKey(now);
    const nextPunch: Punch = {
      id: uid("p"),
      type,
      at: now.toISOString(),
      location: me.site.name,
    };
    const next = records.map((day) => {
      if (day.date !== key) return day;
      const punches = [...day.punches, nextPunch];
      let status = day.status;
      if (type === "in") {
        const [hh, mm] = me.shift.start.split(":").map(Number);
        const start = new Date(now);
        start.setHours(hh, mm, 0, 0);
        const late = Math.max(0, Math.round((now.getTime() - start.getTime()) / 60000));
        status = late > 5 ? "late" : "present";
        return { ...day, punches, status, lateMinutes: late > 5 ? late : undefined };
      }
      if (type === "out") {
        return { ...day, punches, status: status === "today" ? "present" : status };
      }
      return { ...day, punches };
    });
    persistRecords(next);
    const label =
      type === "in"
        ? "เข้างานเรียบร้อย"
        : type === "out"
          ? "ออกงานเรียบร้อย"
          : type === "break_start"
            ? "เริ่มพักเบรก"
            : "กลับเข้างานแล้ว";
    setToast(label);
    window.setTimeout(() => setToast(null), 2400);
  }

  function addLeave(input: Omit<LeaveRequest, "id" | "kind" | "status" | "submittedAt">) {
    const item: LeaveRequest = {
      ...input,
      id: uid("lv"),
      kind: "leave",
      status: "pending",
      submittedAt: new Date().toISOString(),
    };
    persistRequests([item, ...requests]);
    setToast("ส่งคำขอลาแล้ว");
    window.setTimeout(() => setToast(null), 2400);
  }

  function addOt(input: Omit<OvertimeRequest, "id" | "kind" | "status" | "submittedAt">) {
    const item: OvertimeRequest = {
      ...input,
      id: uid("ot"),
      kind: "ot",
      status: "pending",
      submittedAt: new Date().toISOString(),
    };
    persistRequests([item, ...requests]);
    setToast("ส่งคำขอ OT แล้ว");
    window.setTimeout(() => setToast(null), 2400);
  }

  function setRequestStatus(id: string, status: HrRequest["status"]) {
    persistRequests(requests.map((r) => (r.id === id ? { ...r, status } : r)));
    setToast(status === "approved" ? "อนุมัติแล้ว" : "ไม่อนุมัติ");
    window.setTimeout(() => setToast(null), 2400);
  }

  const value: AppState = {
    records,
    requests,
    managerMode,
    toast,
    clock,
    punch,
    addLeave,
    addOt,
    setRequestStatus,
    setManagerMode,
    clearToast: () => setToast(null),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function todayRecord(records: DayRecord[]): DayRecord | undefined {
  const key = todayKey();
  return records.find((r) => r.date === key);
}

export function lastPunchType(record?: DayRecord): PunchType | null {
  const last = record?.punches.at(-1);
  return last?.type ?? null;
}

export function nextPunch(record?: DayRecord): PunchType {
  const last = lastPunchType(record);
  if (!last) return "in";
  if (last === "in" || last === "break_end") return "out";
  if (last === "break_start") return "break_end";
  return "in";
}

export function isWorking(record?: DayRecord): boolean {
  const last = lastPunchType(record);
  return last === "in" || last === "break_end";
}

export function isOnBreak(record?: DayRecord): boolean {
  return lastPunchType(record) === "break_start";
}

export function isDone(record?: DayRecord): boolean {
  return lastPunchType(record) === "out";
}
