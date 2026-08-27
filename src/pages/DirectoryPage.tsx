import { useMemo, useState } from "react";
import { Search, Phone } from "lucide-react";
import { directory } from "../lib/mock";
import { TopBar } from "../components/TopBar";
import { Card } from "../components/ui";

export function DirectoryPage() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return directory;
    return directory.filter(
      (e) =>
        e.name.toLowerCase().includes(s) ||
        e.department.toLowerCase().includes(s) ||
        e.position.toLowerCase().includes(s),
    );
  }, [q]);

  return (
    <div className="pb-8">
      <TopBar title="สมุดรายชื่อ" back="/" />
      <div className="px-4">
        <div className="mb-3 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-card">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ค้นหาชื่อ แผนก ตำแหน่ง"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
        <div className="space-y-2">
          {list.map((e) => (
            <Card key={e.id} className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-teal-50 text-sm font-bold text-brand-800">
                {e.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">
                  {e.name} <span className="font-normal text-slate-400">({e.nickname})</span>
                </p>
                <p className="truncate text-xs text-slate-500">
                  {e.position} · {e.department}
                </p>
              </div>
              <a href={`tel:${e.phone}`} className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600" aria-label={`โทรหา ${e.name}`}>
                <Phone className="h-4 w-4" />
              </a>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
