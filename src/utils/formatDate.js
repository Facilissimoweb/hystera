const italianDate = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(date) {
  return italianDate.format(new Date(`${date}T00:00:00Z`));
}
