export type IconName =
  | "logo"
  | "home"
  | "scan"
  | "clockIn"
  | "clockOut"
  | "qr"
  | "pin"
  | "selfie"
  | "late"
  | "present"
  | "absent"
  | "leave"
  | "break"
  | "branch"
  | "bell"
  | "history"
  | "people"
  | "shield"
  | "spark";

type IconProps = {
  name: IconName;
  className?: string;
};

export function Icon({ name, className = "h-6 w-6" }: IconProps) {
  if (name === "logo") {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <path
          d="M 76 28 A 38 38 0 1 0 88 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M 36 52 L 48 64 L 76 34"
          fill="none"
          stroke="#b6e36a"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths(name)}
    </svg>
  );
}

function paths(name: Exclude<IconName, "logo">) {
  switch (name) {
    case "home":
      return (
        <>
          <path d="M4 11.5 12 5l8 6.5" />
          <path d="M7 10.5V19h10v-8.5" />
          <path d="M10 19v-4h4v4" />
        </>
      );
    case "scan":
      return (
        <>
          <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8" />
          <path d="M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8" />
          <path d="M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16" />
          <path d="M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
          <path d="M7 12h10" />
        </>
      );
    case "clockIn":
      return (
        <>
          <circle cx="10" cy="12" r="6.5" />
          <path d="M10 9.2V12l2 1.4" />
          <path d="M17 8v8" />
          <path d="M17 8l3 2.2" />
        </>
      );
    case "clockOut":
      return (
        <>
          <circle cx="10" cy="12" r="6.5" />
          <path d="M10 9.2V12l2 1.4" />
          <path d="M16.5 16.5 20 13" />
          <path d="M17 13h3" />
        </>
      );
    case "qr":
      return (
        <>
          <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z" />
          <path d="M14 14h2.2M18.2 14H20v2.2M14 18.2V20h2.2M18 18h2v2" />
        </>
      );
    case "pin":
      return (
        <>
          <path d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10z" />
          <circle cx="12" cy="11" r="2" />
        </>
      );
    case "selfie":
      return (
        <>
          <rect x="6" y="3.5" width="12" height="17" rx="2.5" />
          <circle cx="12" cy="10" r="2.2" />
          <path d="M9 15.2c.7-1 1.7-1.5 3-1.5s2.3.5 3 1.5" />
        </>
      );
    case "late":
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4.5L15 15" />
          <path d="M12 4.2V3M12 21v-1.2" />
        </>
      );
    case "present":
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M8.5 12.2 11 14.6 15.8 9.4" />
        </>
      );
    case "absent":
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M9 9l6 6M15 9l-6 6" />
        </>
      );
    case "leave":
      return (
        <>
          <path d="M6 19V6.5A1.5 1.5 0 0 1 7.5 5H16l2 2.2V19z" />
          <path d="M16 5v3h3" />
          <path d="M9 12h6M9 15.5h4" />
        </>
      );
    case "break":
      return (
        <>
          <path d="M6 9h9v6.2a3.2 3.2 0 0 1-3.2 3.2H9.2A3.2 3.2 0 0 1 6 15.2z" />
          <path d="M15 10.5h1.6a2.4 2.4 0 0 1 0 4.8H15" />
          <path d="M8 6.2c.4 1 .2 1.6 0 2.4M11 6.2c.4 1 .2 1.6 0 2.4" />
        </>
      );
    case "branch":
      return (
        <>
          <path d="M5 20V8.5L12 4l7 4.5V20" />
          <path d="M9 20v-5h6v5" />
          <path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" />
        </>
      );
    case "bell":
      return (
        <>
          <path d="M6.2 16.5h11.6l-1.2-2V11a4.6 4.6 0 0 0-9.2 0v3.5z" />
          <path d="M10 16.5a2 2 0 0 0 4 0" />
        </>
      );
    case "history":
      return (
        <>
          <path d="M5 12a7 7 0 1 0 2-4.9" />
          <path d="M5 5v3.2h3.2" />
          <path d="M12 8.5V12l2.4 1.5" />
        </>
      );
    case "people":
      return (
        <>
          <circle cx="9" cy="9" r="2.4" />
          <path d="M4.8 18.2c.6-2.4 2.2-3.6 4.2-3.6s3.6 1.2 4.2 3.6" />
          <circle cx="16" cy="9.4" r="1.8" />
          <path d="M15.2 14.7c1.5.2 2.7 1.1 3.3 3.2" />
        </>
      );
    case "shield":
      return (
        <>
          <path d="M12 3.5 19 6.2v5.3c0 4-2.8 6.8-7 8.5-4.2-1.7-7-4.5-7-8.5V6.2z" />
          <path d="M9 12.1 11.1 14.2 15.2 10" />
        </>
      );
    case "spark":
      return (
        <>
          <path d="M12 3.5 13.4 9 19 10.4 13.4 12 12 17.5 10.6 12 5 10.4 10.6 9z" />
        </>
      );
    default: {
      const _never: never = name;
      return _never;
    }
  }
}

export const iconCatalog: { name: IconName; label: string }[] = [
  { name: "logo", label: "เครื่องหมาย GV" },
  { name: "home", label: "หน้าหลัก" },
  { name: "scan", label: "สแกน" },
  { name: "clockIn", label: "เข้างาน" },
  { name: "clockOut", label: "ออกงาน" },
  { name: "qr", label: "คิวอาร์สาขา" },
  { name: "pin", label: "พิกัด" },
  { name: "selfie", label: "เซลฟี" },
  { name: "present", label: "มาทำงาน" },
  { name: "late", label: "มาสาย" },
  { name: "absent", label: "ขาด" },
  { name: "leave", label: "ลา" },
  { name: "break", label: "พัก" },
  { name: "branch", label: "สาขา" },
  { name: "bell", label: "แจ้งเตือน" },
  { name: "history", label: "ประวัติ" },
  { name: "people", label: "พนักงาน" },
  { name: "shield", label: "ยืนยันตัว" },
  { name: "spark", label: "สำเร็จ" },
];
