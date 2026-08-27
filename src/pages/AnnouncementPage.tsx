import { useParams } from "react-router-dom";
import { announcements } from "../lib/mock";
import { formatDate } from "../lib/format";
import { TopBar } from "../components/TopBar";
import { Card, StatusPill } from "../components/ui";

export function AnnouncementPage() {
  const { id } = useParams();
  const item = announcements.find((a) => a.id === id) ?? announcements[0];
  return (
    <div className="pb-8">
      <TopBar title="ประกาศ" back="/" />
      <div className="px-4">
        <Card>
          <StatusPill tone="teal">{item.tag}</StatusPill>
          <h2 className="mt-3 text-lg font-semibold">{item.title}</h2>
          <p className="mt-1 text-xs text-slate-400">{formatDate(item.date)}</p>
          <p className="mt-4 text-sm leading-6 text-slate-700">{item.body}</p>
        </Card>
      </div>
    </div>
  );
}
