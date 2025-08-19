export function dateToIso(date: Date | null | undefined): string | null {
  if (!date) return null;
  return date.toISOString();
}

export function isoToDate(iso: string | null | undefined): Date | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function formatIsoToDisplay(iso: string | null | undefined): string {
  if (!iso) return "";
  const parsed = isoToDate(iso);
  if (!parsed) return "";
  return parsed.toLocaleDateString();
}
