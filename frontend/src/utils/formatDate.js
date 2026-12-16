const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function formatDate(time) {
  const date = new Date(time);
  return Number.isNaN(date.getTime()) ? "" : dateFormat.format(date);
}
