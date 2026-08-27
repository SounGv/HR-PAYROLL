import { ChevronLeft, Bell } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

type Props = {
  title: string;
  subtitle?: string;
  back?: boolean | string;
  right?: React.ReactNode;
};

export function TopBar({ title, subtitle, back, right }: Props) {
  const navigate = useNavigate();
  const backTo = typeof back === "string" ? back : undefined;

  return (
    <header className="sticky top-0 z-10 flex items-center gap-2 bg-[var(--app-bg)]/90 px-4 pb-3 pt-4 backdrop-blur">
      {back ? (
        <button
          type="button"
          aria-label="ย้อนกลับ"
          className="grid h-9 w-9 place-items-center rounded-full bg-white text-slate-700 shadow-sm"
          onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      ) : (
        <div className="w-9" />
      )}
      <div className="min-w-0 flex-1 text-center">
        <h1 className="truncate text-[15px] font-semibold text-slate-900">{title}</h1>
        {subtitle ? <p className="text-[11px] text-slate-500">{subtitle}</p> : null}
      </div>
      <div className="flex w-9 justify-end">
        {right ?? <span className="w-9" />}
      </div>
    </header>
  );
}

export function BellButton() {
  return (
    <Link
      to="/notifications"
      aria-label="การแจ้งเตือน"
      className="relative grid h-9 w-9 place-items-center rounded-full bg-white text-slate-700 shadow-sm"
    >
      <Bell className="h-4.5 w-4.5 h-4 w-4" />
      <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange-500" />
    </Link>
  );
}
