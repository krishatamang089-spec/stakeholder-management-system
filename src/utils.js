const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export function formatDate(iso) {
  if (!iso) return "–";
  const [y, m, d] = iso.split("-");
  return `${d} ${MONTHS[Number(m) - 1]} ${y}`;
}

export const approvalClass = { Approved: "ok", Pending: "wait", Rejected: "no" };
export const progressClass = { Completed: "ok", "In Progress": "wait", Planned: "" };
