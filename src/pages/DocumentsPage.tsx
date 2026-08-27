import { FileText } from "lucide-react";
import { documents } from "../lib/mock";
import { TopBar } from "../components/TopBar";
import { Card } from "../components/ui";

export function DocumentsPage() {
  return (
    <div className="pb-8">
      <TopBar title="เอกสาร" back="/" />
      <div className="space-y-2 px-4">
        {documents.map((d) => (
          <Card key={d.id} className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-600">
              <FileText className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold">{d.name}</p>
              <p className="text-xs text-slate-500">
                {d.group} · อัปเดต {d.updated}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
