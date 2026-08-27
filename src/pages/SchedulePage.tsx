import { scheduleWeek, me } from "../lib/mock";
import { TopBar } from "../components/TopBar";
import { Card } from "../components/ui";

export function SchedulePage() {
  return (
    <div className="pb-8">
      <TopBar title="กะงานของฉัน" back="/me" />
      <div className="space-y-3 px-4">
        <Card>
          <p className="text-xs text-slate-500">กะหลัก</p>
          <p className="text-base font-semibold">
            {me.shift.name} · {me.shift.start}–{me.shift.end}
          </p>
          <p className="text-xs text-slate-500">พัก {me.shift.break} · {me.site.name}</p>
        </Card>
        {scheduleWeek.map((d) => (
          <Card key={d.date} className={d.current ? "ring-2 ring-brand-600" : ""}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">
                  {d.day} {d.date} ส.ค.
                </p>
                <p className="text-xs text-slate-500">{d.site}</p>
              </div>
              <p className="num text-sm font-semibold">{d.shift}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
