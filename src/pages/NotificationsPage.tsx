import { TopBar } from "../components/TopBar";
import { Card, StatusPill } from "../components/ui";

const items = [
  { id: 1, title: "คำขอลาพักร้อนรออนุมัติ", body: "4–5 ก.ย. · นภา ศรีสุข ยังไม่ได้พิจารณา", tag: "คำขอ", time: "2 ชม." },
  { id: 2, title: "สลิปเงินเดือนสิงหาคมพร้อมแล้ว", body: "ยอดสุทธิโอนวันที่ 28 ส.ค. 2569", tag: "เงินเดือน", time: "1 วัน" },
  { id: 3, title: "มาสาย 12 นาที เมื่อ 14 ส.ค.", body: "ระบบบันทึกอัตโนมัติจาก GPS สำนักงานใหญ่", tag: "ลงเวลา", time: "13 วัน" },
];

export function NotificationsPage() {
  return (
    <div className="pb-8">
      <TopBar title="การแจ้งเตือน" back="/" />
      <div className="space-y-2 px-4">
        {items.map((n) => (
          <Card key={n.id}>
            <div className="flex items-center justify-between">
              <StatusPill tone="teal">{n.tag}</StatusPill>
              <span className="text-[11px] text-slate-400">{n.time}</span>
            </div>
            <p className="mt-2 text-sm font-semibold">{n.title}</p>
            <p className="mt-1 text-xs text-slate-500">{n.body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
