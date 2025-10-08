import Image from "next/image";

export default function RightRail() {
  return (
    <aside
      aria-label="Actions and friends"
      className="hidden md:flex fixed right-3 lg:right-6 top-1/2 -translate-y-1/2 flex-col items-center gap-3 z-30"
    >
      <button aria-label="Nueva party" className="grid place-items-center w-12 h-12 rounded-full bg-red-500 text-white shadow-md">+</button>

      <ul className="flex flex-col items-center gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <li key={i}>
            <button aria-label={`Contact ${i + 1}`} className="block w-12 h-12 rounded-full overflow-hidden ring-2 ring-white shadow">
              <Image src="/titanic.webp" alt={`avatar ${i + 1}`} width={48} height={48} className="h-full w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}


