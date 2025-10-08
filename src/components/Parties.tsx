import Image from "next/image";

export default function Parties() {
  return (
    <section className="px-4 md:px-6 py-2">
      <h2 className="text-lg md:text-xl font-semibold mb-3">Parties</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <PartyCard key={i} />
        ))}
      </div>
    </section>
  );
}

function PartyCard() {
  return (
    <div className="rounded-2xl bg-black/5 p-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl overflow-hidden">
          <Image src="/titanic.webp" alt="party icon" width={40} height={40} className="h-full w-full object-cover" />
        </div>
        <div className="flex-1">
          <div className="font-medium">Bladerunner 2049</div>
          <div className="text-xs text-black/60">Sci fi binge</div>
        </div>
        <div className="flex -space-x-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Image key={i} src="/titanic.webp" alt={`member ${i+1}`} width={28} height={28} className="w-7 h-7 rounded-full ring-2 ring-white object-cover" />
          ))}
        </div>
      </div>
    </div>
  );
}


