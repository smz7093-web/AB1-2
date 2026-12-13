export const formatCost = (cost: number | null) =>
  cost === null ? "비용 기록 없음" : `${cost.toLocaleString("ko-KR")}원`;

// "2026-08-14" → "2026. 8. 14."
export function formatDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return y && m && d ? `${y}. ${m}. ${d}.` : "";
}
