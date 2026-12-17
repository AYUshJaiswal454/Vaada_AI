// Date helpers shared by the dashboard.

export function bucketOf(c, now = Date.now()) {
  if (c.status === "done") return "done";
  if (c.status === "dismissed") return "dismissed";
  if (!c.deadline) return "pending";
  const diff = new Date(c.deadline).getTime() - now;
  if (diff < 0) return "overdue";
  if (diff < 48 * 60 * 60 * 1000) return "due_soon";
  return "pending";
}

export function countdown(deadline, now = Date.now()) {
  if (!deadline) return "No deadline";
  const diff = new Date(deadline).getTime() - now;
  const abs = Math.abs(diff);
  const mins = Math.round(abs / 60000);
  const hours = Math.round(abs / 3600000);
  const days = Math.round(abs / 86400000);
  let txt;
  if (mins < 60) txt = `${mins} min`;
  else if (hours < 48) txt = `${hours} h`;
  else txt = `${days} days`;
  return diff < 0 ? `Overdue by ${txt}` : `Due in ${txt}`;
}

export function prettyDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}
