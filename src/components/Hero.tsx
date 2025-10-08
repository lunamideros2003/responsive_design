import Image from "next/image";

export default function Hero() {
  return (
    <section className="px-4 md:px-6 pb-6">
      <div className="rounded-3xl overflow-hidden relative bg-black">
        <Image src="/titanic.webp" alt="main banner" width={1600} height={640} className="w-full h-[220px] md:h-[340px] object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/20 to-transparent" />
        <div className="absolute left-6 bottom-6 right-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="text-white">
            <div className="mb-2 flex items-center gap-2 text-xs">
              <Badge>10XP / episode</Badge>
              <AvatarRow count={5} />
              <span className="text-white/80">+5 friends are watching</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold">The Witcher</h1>
            <div className="mt-1 text-white/90 text-sm">98% Match · 2 seasons</div>
            <div className="mt-4 flex items-center gap-2">
              <button className="rounded-xl bg-red-600 text-white px-5 py-2 text-sm font-semibold">Watch</button>
              <button className="rounded-xl bg-white/20 text-white px-3 py-2">+</button>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <MiniCard />
            <MiniCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-full bg-white/20 text-white px-2 py-1">{children}</span>;
}

function AvatarRow({ count = 3 }: { count?: number }) {
  return (
    <div className="flex -space-x-3">
      {Array.from({ length: count }).map((_, i) => (
        <Image key={i} src="/titanic.webp" alt={`friend ${i+1}`} width={28} height={28} className="w-7 h-7 rounded-full ring-2 ring-white object-cover" />
      ))}
    </div>
  );
}

function MiniCard() {
  return (
    <div className="w-24 h-14 rounded-xl overflow-hidden">
      <Image src="/titanic.webp" alt="thumbnail" width={96} height={56} className="w-full h-full object-cover" />
    </div>
  );
}


