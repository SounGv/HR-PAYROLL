export function todayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function formatDate(key: string, opts?: Intl.DateTimeFormatOptions): string {
  return parseKey(key).toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...opts,
  });
}

export function formatMoney(amount: number): string {
  return amount.toLocaleString("th-TH", { minimumFractionDigits: 0 });
}

export function monthLabel(key: string): string {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("th-TH", {
    month: "long",
    year: "numeric",
  });
}

export function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export const leaveLabels: Record<string, string> = {
  annual: "ลาพักร้อน",
  sick: "ลาป่วย",
  personal: "ลากิจ",
  wfh: "Work from home",
};

export const punchLabels: Record<string, string> = {
  in: "เข้างาน",
  out: "ออกงาน",
  break_start: "พักเบรก",
  break_end: "กลับเข้างาน",
};
