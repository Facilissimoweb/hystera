const italianDate = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(date) {
  const timestamp = date.length === 10 ? `${date}T00:00:00Z` : date;
  return italianDate.format(new Date(timestamp));
}
