export function printDocument(): void {
  if (typeof window !== "undefined") window.print();
}
