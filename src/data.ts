export type Method = "qr" | "gps" | "selfie";
export type PunchKind = "in" | "out";

export type ScanEvent = {
  id: string;
  name: string;
  role: string;
  kind: PunchKind;
  method: Method;
  at: string;
  site: string;
  late?: boolean;
};

export const me = {
  name: "พิมพ์ชนก แสงทอง",
  nickname: "พิมพ์",
  id: "GV-1048",
  role: "HRBP",
  site: "สำนักงานใหญ่ สีลม",
  shift: "08:30–17:30",
};

export const seedScans: ScanEvent[] = [
  {
    id: "s1",
    name: "ธนกฤต วงศ์ดี",
    role: "Frontend",
    kind: "in",
    method: "qr",
    at: "08:21",
    site: "สีลม",
  },
  {
    id: "s2",
    name: "ศิริพร บุญมี",
    role: "Office",
    kind: "in",
    method: "gps",
    at: "08:27",
    site: "สีลม",
  },
  {
    id: "s3",
    name: "อภิชาติ ตั้งตรง",
    role: "QA",
    kind: "in",
    method: "selfie",
    at: "08:46",
    site: "สีลม",
    late: true,
  },
  {
    id: "s4",
    name: "วรเมธ ชัยชนะ",
    role: "Payroll",
    kind: "out",
    method: "qr",
    at: "12:02",
    site: "สีลม",
  },
];

export const roster = [
  { name: "นภา ศรีสุข", status: "มา", time: "08:11" },
  { name: "ธนกฤต วงศ์ดี", status: "มา", time: "08:21" },
  { name: "พิมพ์ชนก แสงทอง", status: "ยังไม่เข้า", time: "—" },
  { name: "อภิชาติ ตั้งตรง", status: "สาย", time: "08:46" },
  { name: "ศิริพร บุญมี", status: "มา", time: "08:27" },
  { name: "วรเมธ ชัยชนะ", status: "พัก", time: "12:02" },
];

export function methodLabel(method: Method) {
  switch (method) {
    case "qr":
      return "สแกนคิวอาร์สาขา";
    case "gps":
      return "อยู่ในรั้วพื้นที่";
    case "selfie":
      return "เซลฟียืนยันตัว";
    default: {
      const _never: never = method;
      return _never;
    }
  }
}
