export type GuestRecord = { id: string; guestName: string; tableName: string; seatNumber?: string; invitationCode?: string };
export const mockGuests: GuestRecord[] = [
  { id: "guest-001", guestName: "Nimal Perera", tableName: "Table 01", seatNumber: "01", invitationCode: "AUSH-01" },
  { id: "guest-002", guestName: "Kavindi Perera", tableName: "Table 01", seatNumber: "02" },
  { id: "guest-003", guestName: "Dilan Fernando", tableName: "Table 02", seatNumber: "04" },
  { id: "guest-004", guestName: "Eshana Sangeeth", tableName: "Table 03", seatNumber: "06" },
  { id: "guest-005", guestName: "Nimal Perera", tableName: "Table 05", seatNumber: "08", invitationCode: "AUSH-05" },
  { id: "guest-006", guestName: "Sanjana Jayawardena", tableName: "Table 05", seatNumber: "09" },
  { id: "guest-007", guestName: "Ravi Wijesinghe", tableName: "Garden Table", seatNumber: "12" },
  { id: "guest-008", guestName: "Maya De Silva", tableName: "Table 08" },
];
