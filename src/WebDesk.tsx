import { iconCatalog, Icon, type IconName } from "./icons";
import { methodLabel, roster, type ScanEvent } from "./data";

type WebPage = "board" | "station" | "people" | "icons";

const nav: { id: WebPage; label: string; icon: IconName }[] = [
  { id: "board", label: "แดชบอร์ดวันนี้", icon: "home" },
  { id: "station", label: "จุดสแกนสาขา", icon: "scan" },
  { id: "people", label: "พนักงานในกะ", icon: "people" },
  { id: "icons", label: "ชุดไอคอน", icon: "spark" },
];

export function WebDesk({
  page,
  onPage,
  scans,
}: {
  page: WebPage;
  onPage: (page: WebPage) => void;
  scans: ScanEvent[];
}) {
  const present = scans.filter((s) => s.kind === "in" && !s.late).length;
  const late = scans.filter((s) => s.late).length;

  return (
    <div className="flex min-h-full bg-paper text-ink">
      <aside className="flex w-64 shrink-0 flex-col border-r border-[#e4eadc] bg-white px-4 py-5">
        <div className="flex items-center gap-2.5 px-2">
          <Icon name="logo" className="h-10 w-10 text-brand" />
          <div>
            <p className="text-lg font-semibold leading-none text-brand">Gadget Villa</p>
            <p className="mt-1 text-xs text-slate-500">GV Scan · เข้า–ออกงาน</p>
          </div>
        </div>
        <nav className="mt-8 space-y-1">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onPage(item.id)}
              className={[
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium",
                page === item.id ? "bg-brand-mist text-brand-dark" : "text-slate-600 hover:bg-[#f6f8f2]",
              ].join(" ")}
            >
              <Icon name={item.icon} className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-[#f6f8f2] p-3 text-xs leading-5 text-slate-600">
          สาขาสีลม · รัศมีเช็คอิน 80 ม.
          <br />
          กะปกติ 08:30–17:30
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-8 py-6">
        <header className="flex items-end justify-between">
          <div>
            <p className="text-sm text-slate-500">วันศุกร์ 25 กันยายน 2569</p>
            <h1 className="mt-1 text-2xl font-semibold text-slate-800">
              {page === "board" && "ภาพรวมการเข้างาน"}
              {page === "station" && "จุดสแกนประจำสาขา"}
              {page === "people" && "พนักงานในกะวันนี้"}
              {page === "icons" && "ไอคอนของระบบสแกน"}
            </h1>
          </div>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-[11px] bg-white text-brand-dark shadow-card">
            <Icon name="bell" className="h-5 w-5" />
          </button>
        </header>

        {page === "board" && (
          <div className="mt-6 grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
            <section className="space-y-4">
              <div className="grid grid-cols-4 gap-3">
                <Stat icon="present" label="เข้าแล้ว" value={String(18 + present)} hint="ในพื้นที่" />
                <Stat icon="late" label="มาสาย" value={String(2 + late)} hint="เกิน 08:30" />
                <Stat icon="absent" label="ยังไม่เข้า" value="6" hint="รอสแกน" />
                <Stat icon="leave" label="ลาวันนี้" value="3" hint="อนุมัติแล้ว" />
              </div>
              <div className="rounded-[22px] bg-white p-5 shadow-card">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">สแกนล่าสุด</h2>
                  <span className="text-xs text-slate-500">อัปเดตจากแอปมือถือและจุดสาขา</span>
                </div>
                <ul className="mt-4 divide-y divide-[#eef2e8]">
                  {scans.map((scan) => (
                    <li key={scan.id} className="flex items-center gap-3 py-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-mist text-brand-dark">
                        <Icon name={scan.kind === "in" ? "clockIn" : "clockOut"} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{scan.name}</p>
                        <p className="text-xs text-slate-500">
                          {scan.kind === "in" ? "เข้างาน" : "ออกงาน"} · {methodLabel(scan.method)}
                        </p>
                      </div>
                      <span className="num text-sm font-medium">{scan.at}</span>
                      {scan.late ? (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">สาย</span>
                      ) : (
                        <span className="rounded-full bg-brand-mist px-2 py-0.5 text-xs font-medium text-brand-dark">ปกติ</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
            <aside className="rounded-[22px] bg-brand p-5 text-white shadow-card">
              <p className="text-sm text-white/80">คิวอาร์สาขาสีลม</p>
              <h2 className="mt-1 text-xl font-semibold">ให้พนักงานสแกนที่ประตู</h2>
              <div className="mt-5 grid aspect-square place-items-center rounded-2xl bg-white text-brand">
                <Icon name="qr" className="h-28 w-28" />
              </div>
              <p className="mt-4 text-sm leading-6 text-white/85">
                สแกนแล้วเลือกเข้างานหรือออกงาน ระบบตรวจรั้วพื้นที่และเซลฟีตามนโยบายสาขา
              </p>
            </aside>
          </div>
        )}

        {page === "station" && (
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <MethodCard icon="qr" title="คิวอาร์สาขา" body="ติดที่ประตูสำนักงาน ใช้เมื่ออยู่ในอาคารและกล้องอ่านโค้ดได้" />
            <MethodCard icon="pin" title="รั้วพื้นที่" body="เช็คพิกัดในรัศมี 80 เมตร ใช้เมื่อลืมสแกนที่ประตูแต่ยังอยู่ในสาขา" />
            <MethodCard icon="selfie" title="เซลฟียืนยัน" body="ใช้เมื่อทำงานนอกสถานที่ ต้องมีเหตุผลและรูปยืนยันตัวในจังหวะเดียวกัน" />
          </div>
        )}

        {page === "people" && (
          <div className="mt-6 overflow-hidden rounded-[22px] bg-white shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#f6f8f2] text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">พนักงาน</th>
                  <th className="px-5 py-3 font-medium">สถานะ</th>
                  <th className="px-5 py-3 font-medium">เวลา</th>
                </tr>
              </thead>
              <tbody>
                {roster.map((row) => (
                  <tr key={row.name} className="border-t border-[#eef2e8]">
                    <td className="px-5 py-3.5 font-medium">{row.name}</td>
                    <td className="px-5 py-3.5">{row.status}</td>
                    <td className="num px-5 py-3.5">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {page === "icons" && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {iconCatalog.map((item) => (
              <div key={item.name} className="rounded-[22px] bg-white p-4 shadow-card">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-mist text-brand-dark">
                  <Icon name={item.name} className="h-6 w-6" />
                </span>
                <p className="mt-3 text-sm font-semibold">{item.label}</p>
                <p className="text-xs text-slate-500">{item.name}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function Stat({ icon, label, value, hint }: { icon: IconName; label: string; value: string; hint: string }) {
  return (
    <div className="rounded-[22px] bg-white p-4 shadow-card">
      <Icon name={icon} className="h-5 w-5 text-brand" />
      <p className="num mt-3 text-2xl font-semibold">{value}</p>
      <p className="text-sm font-medium">{label}</p>
      <p className="text-xs text-slate-500">{hint}</p>
    </div>
  );
}

function MethodCard({ icon, title, body }: { icon: IconName; title: string; body: string }) {
  return (
    <article className="rounded-[22px] bg-white p-5 shadow-card">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </article>
  );
}

export type { WebPage };
