import { useState } from "react";
import { seedScans, type Method, type PunchKind, type ScanEvent } from "./data";
import { MobileApp } from "./MobileApp";
import { WebDesk, type WebPage } from "./WebDesk";

type Surface = "web" | "mobile";

export default function App() {
  const [surface, setSurface] = useState<Surface>("web");
  const [page, setPage] = useState<WebPage>("board");
  const [scans, setScans] = useState<ScanEvent[]>(seedScans);

  function onScan(kind: PunchKind, method: Method) {
    const now = new Date();
    const at = now.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit", hour12: false });
    setScans((current) => [
      {
        id: `live-${now.getTime()}`,
        name: "พิมพ์ชนก แสงทอง",
        role: "HRBP",
        kind,
        method,
        at,
        site: "สีลม",
      },
      ...current,
    ]);
  }

  return (
    <div className="min-h-full">
      <div className="flex items-center justify-between border-b border-[#e4eadc] bg-white px-4 py-3">
        <p className="text-sm font-semibold text-brand">แบบดีไซน์ GV Scan</p>
        <div className="flex rounded-[11px] bg-[#f3f6ee] p-1 text-sm font-medium">
          {(
            [
              ["web", "เว็บไซต์"],
              ["mobile", "แอปมือถือ"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSurface(id)}
              className={["rounded-[9px] px-3 py-1.5", surface === id ? "bg-brand text-white" : "text-slate-600"].join(" ")}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {surface === "web" ? (
        <WebDesk page={page} onPage={setPage} scans={scans} />
      ) : (
        <div className="grid min-h-[calc(100vh-57px)] place-items-center bg-[#e7eee2] py-8">
          <MobileApp scans={scans} onScan={onScan} />
        </div>
      )}
    </div>
  );
}
