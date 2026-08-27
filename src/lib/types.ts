export type PunchType = "in" | "out" | "break_start" | "break_end";

export type AttendanceStatus =
  | "present"
  | "late"
  | "absent"
  | "leave"
  | "weekend"
  | "holiday"
  | "today"
  | "upcoming";

export type Punch = {
  id: string;
  type: PunchType;
  at: string;
  location: string;
};

export type DayRecord = {
  date: string;
  status: AttendanceStatus;
  punches: Punch[];
  lateMinutes?: number;
  otHours?: number;
  note?: string;
};

export type RequestStatus = "pending" | "approved" | "rejected";

export type LeaveType = "annual" | "sick" | "personal" | "wfh";

export type LeaveRequest = {
  id: string;
  kind: "leave";
  type: LeaveType;
  from: string;
  to: string;
  days: number;
  reason: string;
  status: RequestStatus;
  submittedAt: string;
};

export type OvertimeRequest = {
  id: string;
  kind: "ot";
  date: string;
  hours: number;
  reason: string;
  status: RequestStatus;
  submittedAt: string;
};

export type HrRequest = LeaveRequest | OvertimeRequest;

export type Payslip = {
  id: string;
  month: string;
  paidOn: string;
  earnings: { label: string; amount: number }[];
  deductions: { label: string; amount: number }[];
};

export type Employee = {
  id: string;
  name: string;
  nickname: string;
  position: string;
  department: string;
  initials: string;
  phone: string;
};

export type Announcement = {
  id: string;
  title: string;
  body: string;
  date: string;
  tag: string;
};
