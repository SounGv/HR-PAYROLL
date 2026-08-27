import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { AppProvider } from "./lib/store";
import { HomePage } from "./pages/HomePage";
import { TimePage } from "./pages/TimePage";
import { AttendancePage } from "./pages/AttendancePage";
import { RequestsPage } from "./pages/RequestsPage";
import { LeaveFormPage } from "./pages/LeaveFormPage";
import { OtFormPage } from "./pages/OtFormPage";
import { PayslipDetailPage, PayslipPage } from "./pages/PayslipPage";
import { PersonalInfoPage, ProfilePage } from "./pages/ProfilePage";
import { ApprovalsPage } from "./pages/ApprovalsPage";
import { DirectoryPage } from "./pages/DirectoryPage";
import { DocumentsPage } from "./pages/DocumentsPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { SchedulePage } from "./pages/SchedulePage";
import { AnnouncementPage } from "./pages/AnnouncementPage";

function PayslipRoute() {
  const { id } = useParams();
  return <PayslipDetailPage id={id ?? "2026-08"} />;
}

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/time" element={<TimePage />} />
          <Route path="/time/history" element={<AttendancePage />} />
          <Route path="/requests" element={<RequestsPage />} />
          <Route path="/leave/new" element={<LeaveFormPage />} />
          <Route path="/ot/new" element={<OtFormPage />} />
          <Route path="/pay" element={<PayslipPage />} />
          <Route path="/pay/:id" element={<PayslipRoute />} />
          <Route path="/me" element={<ProfilePage />} />
          <Route path="/me/info" element={<PersonalInfoPage />} />
          <Route path="/approvals" element={<ApprovalsPage />} />
          <Route path="/directory" element={<DirectoryPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/announcements/:id" element={<AnnouncementPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}
