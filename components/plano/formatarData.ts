/** "2026-08-16" → "16/08/2026", sem passar por Date (que traria fuso). */
export function formatarData(iso: string): string {
  return iso.split("-").reverse().join("/");
}
