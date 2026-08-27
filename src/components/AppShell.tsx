import { Outlet, useLocation } from "react-router-dom";
import { BottomNav } from "./BottomNav";
import { useApp } from "../lib/store";

const TAB_PATHS = new Set(["/", "/time", "/requests", "/pay", "/me"]);

export function AppShell() {
  const { toast } = useApp();
  const { pathname } = useLocation();
  const showNav = TAB_PATHS.has(pathname);

  return (
    <div className="app-shell">
      <div className="phone">
        <div className="screen-scroll">
          <Outlet />
        </div>
        {showNav ? <BottomNav /> : null}
        {toast ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-24 z-30 flex justify-center px-6">
            <div className="toast-in rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-lg">
              {toast}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
