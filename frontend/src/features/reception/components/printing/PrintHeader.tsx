export function PrintHeader({ hospitalName = "Hospital Management System" }: { hospitalName?: string }) {
  return <header className="border-b-2 border-black pb-3 text-center text-black">
    <h1 className="text-xl font-bold">{hospitalName}</h1><p className="text-xs">Consultation & patient services</p>
  </header>;
}
