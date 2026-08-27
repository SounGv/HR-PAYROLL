import { Link } from "react-router-dom";
import { ChevronRight, Download } from "lucide-react";
import { formatMoney, monthLabel } from "../lib/format";
import { payslips } from "../lib/mock";
import { TopBar } from "../components/TopBar";
import { Card } from "../components/ui";

function netOf(id: string) {
  const slip = payslips.find((p) => p.id === id)!;
  const earn = slip.earnings.reduce((s, x) => s + x.amount, 0);
  const ded = slip.deductions.reduce((s, x) => s + x.amount, 0);
  return earn - ded;
}

export function PayslipPage() {
  const latest = payslips[0];
  const net = netOf(latest.id);

  return (
    <div className="pb-4">
      <TopBar title="สลิปเงินเดือน" subtitle="Payroll" />
      <div className="space-y-4 px-4">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 to-teal-600 p-5 text-white shadow-punch">
          <p className="text-xs text-teal-100">{monthLabel(latest.month)}</p>
          <p className="mt-1 text-sm text-teal-100">ยอดรับสุทธิ</p>
          <p className="num mt-1 text-4xl font-extrabold tracking-tight">฿{formatMoney(net)}</p>
          <Link
            to={`/pay/${latest.id}`}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold"
          >
            ดูรายละเอียด <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-2">
          {payslips.map((p) => (
            <Link key={p.id} to={`/pay/${p.id}`}>
              <Card className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{monthLabel(p.month)}</p>
                  <p className="text-xs text-slate-500">โอน {new Date(p.paidOn).toLocaleDateString("th-TH")}</p>
                </div>
                <div className="text-right">
                  <p className="num text-sm font-bold">฿{formatMoney(netOf(p.id))}</p>
                  <p className="text-[11px] text-slate-400">สุทธิ</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PayslipDetailPage({ id }: { id: string }) {
  const slip = payslips.find((p) => p.id === id) ?? payslips[0];
  const earn = slip.earnings.reduce((s, x) => s + x.amount, 0);
  const ded = slip.deductions.reduce((s, x) => s + x.amount, 0);

  return (
    <div className="pb-8">
      <TopBar title={monthLabel(slip.month)} back="/pay" />
      <div className="space-y-4 px-4">
        <Card className="text-center">
          <p className="text-xs text-slate-500">ยอดรับสุทธิ</p>
          <p className="num mt-1 text-3xl font-extrabold">฿{formatMoney(earn - ded)}</p>
        </Card>
        <Card>
          <h2 className="text-sm font-semibold">รายได้</h2>
          <ul className="mt-2 space-y-2">
            {slip.earnings.map((row) => (
              <li key={row.label} className="flex justify-between text-sm">
                <span className="text-slate-600">{row.label}</span>
                <span className="num font-semibold">{formatMoney(row.amount)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-slate-100 pt-3 text-sm font-semibold">
            <span>รวมรายได้</span>
            <span className="num">{formatMoney(earn)}</span>
          </div>
        </Card>
        <Card>
          <h2 className="text-sm font-semibold">รายการหัก</h2>
          <ul className="mt-2 space-y-2">
            {slip.deductions.map((row) => (
              <li key={row.label} className="flex justify-between text-sm">
                <span className="text-slate-600">{row.label}</span>
                <span className="num font-semibold text-rose-600">-{formatMoney(row.amount)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-slate-100 pt-3 text-sm font-semibold">
            <span>รวมรายการหัก</span>
            <span className="num">{formatMoney(ded)}</span>
          </div>
        </Card>
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-3 text-sm font-semibold text-slate-800 shadow-card"
        >
          <Download className="h-4 w-4" /> ดาวน์โหลด PDF (เดโม)
        </button>
      </div>
    </div>
  );
}
