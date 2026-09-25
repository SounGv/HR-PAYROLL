import { useState } from "react";
import { me, methodLabel, type Method, type PunchKind, type ScanEvent } from "./data";
import { Icon, type IconName } from "./icons";

type Tab = "home" | "scan" | "history" | "me";

export function MobileApp({
  scans,
  onScan,
}: {
  scans: ScanEvent[];
  onScan: (kind: PunchKind, method: Method) => void;
}) {
  const [tab, setTab] = useState<Tab>("scan");
  const [method, setMethod] = useState<Method>("qr");
  const [kind, setKind] = useState<PunchKind>("in");
  const [phase, setPhase] = useState<"aim" | "done">("aim");

  function submit() {
    onScan(kind, method);
    setPhase("done");
  }

  return (
    <div className="mx-auto flex h-[780px] w-[390px] flex-col overflow-hidden rounded-[36px] border-[10px] border-[#182014] bg-paper shadow-card">
      <div className="flex items-center justify-between px-5 pb-2 pt-3 text-[11px] font-medium">
        <span className="num">09:41</span>
        <span>GV Scan</span>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-3">
        {tab === "home" && <Home scans={scans} onScan={() => setTab("scan")} />}
        {tab === "scan" && (
          <Scan
            method={method}
            kind={kind}
            phase={phase}
            onMethod={(next) => {
              setMethod(next);
              setPhase("aim");
            }}
            onKind={(next) => {
              setKind(next);
              setPhase("aim");
            }}
            onSubmit={submit}
            onAgain={() => setPhase("aim")}
          />
        )}
        {tab === "history" && <History scans={scans} />}
        {tab === "me" && <Me />}
      </div>
      <nav className="grid grid-cols-4 border-t border-[#e4eadc] bg-white px-2 py-2">
        {(
          [
            ["home", "หน้าหลัก", "home"],
            ["scan", "สแกน", "scan"],
            ["history", "ประวัติ", "history"],
            ["me", "ฉัน", "people"],
          ] as const
        ).map(([id, label, icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={["flex flex-col items-center gap-0.5 text-[11px]", tab === id ? "text-brand" : "text-slate-400"].join(" ")}
          >
            <Icon name={icon} className="h-5 w-5" />
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}

function Home({ scans, onScan }: { scans: ScanEvent[]; onScan: () => void }) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-500">สวัสดี {me.nickname}</p>
      <h2 className="text-2xl font-semibold">ยังไม่ได้สแกนเข้างาน</h2>
      <button type="button" onClick={onScan} className="flex w-full items-center justify-between rounded-[22px] bg-brand px-4 py-4 text-left text-white">
        <span>
          <span className="block text-lg font-semibold">สแกนเข้างาน</span>
          <span className="text-sm text-white/80">{me.site}</span>
        </span>
        <Icon name="scan" className="h-7 w-7" />
      </button>
      <div className="rounded-[22px] bg-white p-4 shadow-card">
        <p className="text-sm font-semibold">กะวันนี้</p>
        <p className="mt-1 text-sm text-slate-600">{me.shift} · พัก 12:00–13:00</p>
      </div>
      <p className="text-xs text-slate-500">ทีมสแกนไปแล้ว {scans.length} ครั้ง</p>
    </div>
  );
}

function Scan({
  method,
  kind,
  phase,
  onMethod,
  onKind,
  onSubmit,
  onAgain,
}: {
  method: Method;
  kind: PunchKind;
  phase: "aim" | "done";
  onMethod: (method: Method) => void;
  onKind: (kind: PunchKind) => void;
  onSubmit: () => void;
  onAgain: () => void;
}) {
  const methods: { id: Method; label: string; icon: IconName }[] = [
    { id: "qr", label: "คิวอาร์", icon: "qr" },
    { id: "gps", label: "พื้นที่", icon: "pin" },
    { id: "selfie", label: "เซลฟี", icon: "selfie" },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {(["in", "out"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onKind(item)}
            className={[
              "rounded-[11px] py-2 text-sm font-semibold",
              kind === item ? "bg-brand text-white" : "bg-white text-slate-600",
            ].join(" ")}
          >
            {item === "in" ? "เข้างาน" : "ออกงาน"}
          </button>
        ))}
      </div>

      <div className="relative mt-4 aspect-[4/5] overflow-hidden rounded-[22px] bg-[#142116]">
        <div className="absolute inset-6 rounded-2xl border-2 border-white/80" />
        {phase === "aim" && <div className="scan-line absolute left-8 right-8 h-0.5 bg-brand-lime" />}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
          <p className="text-sm font-semibold">{phase === "done" ? "บันทึกแล้ว" : methodLabel(method)}</p>
          <p className="text-xs text-white/75">{me.site} · ห่าง 12 ม.</p>
        </div>
        {phase === "done" && (
          <div className="absolute inset-0 grid place-items-center bg-[#142116]/80 text-white">
            <div className="text-center">
              <span className="relative mx-auto grid h-16 w-16 place-items-center">
                <span className="pulse-ring absolute inset-0 rounded-full border-2 border-brand-lime" />
                <Icon name="present" className="h-12 w-12 text-brand-lime" />
              </span>
              <p className="mt-3 text-lg font-semibold">{kind === "in" ? "เข้างานสำเร็จ" : "ออกงานสำเร็จ"}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {methods.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onMethod(item.id)}
            className={[
              "flex flex-col items-center gap-1 rounded-[11px] py-2 text-xs font-medium",
              method === item.id ? "bg-brand-mist text-brand-dark" : "bg-white text-slate-500",
            ].join(" ")}
          >
            <Icon name={item.icon} className="h-5 w-5" />
            {item.label}
          </button>
        ))}
      </div>

      {phase === "aim" ? (
        <button type="button" onClick={onSubmit} className="mt-3 h-[52px] w-full rounded-[11px] bg-brand text-base font-semibold text-white">
          {kind === "in" ? "ยืนยันเข้างาน" : "ยืนยันออกงาน"}
        </button>
      ) : (
        <button type="button" onClick={onAgain} className="mt-3 h-[52px] w-full rounded-[11px] bg-white text-base font-semibold text-brand-dark">
          สแกนอีกครั้ง
        </button>
      )}
    </div>
  );
}

function History({ scans }: { scans: ScanEvent[] }) {
  return (
    <ul className="space-y-2">
      {scans.map((scan) => (
        <li key={scan.id} className="flex items-center gap-3 rounded-[18px] bg-white p-3">
          <Icon name={scan.kind === "in" ? "clockIn" : "clockOut"} className="h-5 w-5 text-brand" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{scan.name}</p>
            <p className="text-xs text-slate-500">{methodLabel(scan.method)}</p>
          </div>
          <span className="num text-sm">{scan.at}</span>
        </li>
      ))}
    </ul>
  );
}

function Me() {
  return (
    <div className="rounded-[22px] bg-white p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-sm font-semibold text-white">พส</span>
        <div>
          <p className="font-semibold">{me.name}</p>
          <p className="text-sm text-slate-500">
            {me.id} · {me.role}
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-600">ยืนยันตัวด้วยคิวอาร์สาขา พิกัด หรือเซลฟี ตามนโยบายของสาขา</p>
    </div>
  );
}
