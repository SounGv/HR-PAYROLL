import { Check, X } from "lucide-react";
import { teamPending } from "../lib/mock";
import { useApp } from "../lib/store";
import { TopBar } from "../components/TopBar";
import { Card, StatusPill } from "../components/ui";

export function ApprovalsPage() {
  const { managerMode, setManagerMode, requests, setRequestStatus } = useApp();
  const pendingMine = requests.filter((r) => r.status === "pending");

  return (
    <div className="pb-8">
      <TopBar title="คิวอนุมัติ" back="/me" />
      <div className="space-y-4 px-4">
        {!managerMode ? (
          <Card>
            <p className="text-sm font-semibold">เปิดโหมดหัวหน้างานเพื่อทดลองอนุมัติทีม</p>
            <button
              type="button"
              onClick={() => setManagerMode(true)}
              className="mt-3 w-full rounded-2xl bg-brand-700 py-2.5 text-sm font-semibold text-white"
            >
              เปิดโหมดหัวหน้างาน
            </button>
          </Card>
        ) : (
          <>
            <p className="text-xs font-semibold text-slate-500">ทีมรอพิจารณา</p>
            {teamPending.map((item) => (
              <Card key={item.id}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      {item.type} · {item.detail}
                    </p>
                  </div>
                  <StatusPill tone="amber">{item.when}</StatusPill>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button type="button" className="flex items-center justify-center gap-1 rounded-xl bg-slate-100 py-2 text-sm font-semibold text-slate-700">
                    <X className="h-4 w-4" /> ไม่อนุมัติ
                  </button>
                  <button type="button" className="flex items-center justify-center gap-1 rounded-xl bg-emerald-600 py-2 text-sm font-semibold text-white">
                    <Check className="h-4 w-4" /> อนุมัติ
                  </button>
                </div>
              </Card>
            ))}
          </>
        )}

        <p className="text-xs font-semibold text-slate-500">คำขอของฉันที่รออยู่</p>
        {pendingMine.length === 0 ? (
          <p className="text-sm text-slate-500">ไม่มีคำขอรออนุมัติ</p>
        ) : (
          pendingMine.map((r) => (
            <Card key={r.id} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">{r.kind === "leave" ? "ลา" : "OT"}</p>
                <p className="text-xs text-slate-500">{r.reason}</p>
              </div>
              {managerMode ? (
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setRequestStatus(r.id, "rejected")}
                    className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold"
                  >
                    ปฏิเสธ
                  </button>
                  <button
                    type="button"
                    onClick={() => setRequestStatus(r.id, "approved")}
                    className="rounded-lg bg-emerald-600 px-2 py-1 text-xs font-semibold text-white"
                  >
                    อนุมัติ
                  </button>
                </div>
              ) : (
                <StatusPill tone="amber">รอหัวหน้า</StatusPill>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
