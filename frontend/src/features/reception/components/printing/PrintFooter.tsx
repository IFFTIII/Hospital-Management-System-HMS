export function PrintFooter({ note = "Please keep this document for your records." }: { note?: string }) {
  return <footer className="mt-6 border-t border-black pt-2 text-center text-xs text-black">{note}</footer>;
}
