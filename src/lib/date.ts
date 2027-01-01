/** Accepts "YYYY-MM-DD", "DD.MM.YYYY" (notes frontmatter) and RSS dates. */
export function parseDate(value: string): Date {
  const tr = value.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  return new Date(tr ? `${tr[3]}-${tr[2]}-${tr[1]}` : value);
}

export function formatDate(value: string): string {
  const date = parseDate(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  });
}
