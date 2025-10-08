import Image from "next/image";

type Card = { title: string };

export default function Row({ title, items = 6 }: { title: string; items?: number }) {
  return (
    <section className="px-4 md:px-6 py-2">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg md:text-xl font-semibold">{title}</h2>
        <div className="h-2 w-24 rounded-full bg-black/10" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
        {Array.from({ length: items }).map((_, i) => (
          <Tile key={i} />
        ))}
      </div>
    </section>
  );
}

function Tile() {
  return (
    <div className="rounded-2xl overflow-hidden bg-black/5 aspect-[16/10] relative">
      <Image src="/titanic.webp" alt="poster" fill className="object-cover" />
      <div className="absolute top-2 left-2 text-[10px] font-semibold text-white bg-black/50 px-2 py-1 rounded-full">10XP</div>
    </div>
  );
}


