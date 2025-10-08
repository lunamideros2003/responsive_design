"use client";
import Image from "next/image";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-60 shrink-0 gap-6 p-4">
      <div className="flex items-center gap-2 px-2">
        <div className="w-6 h-6 rounded bg-red-500" />
        <span className="font-semibold text-lg">Netflix</span>
      </div>
      <nav className="flex flex-col gap-1 text-sm">
        <Section title="Menu" />
        <NavItem label="Browse" active />
        <NavItem label="Watchlist" />
        <NavItem label="Coming soon" />
        <Section title="Social" />
        <NavItem label="Friends" />
        <NavItem label="Parties" />
        <Section title="General" />
        <NavItem label="Settings" />
        <NavItem label="Log out" />
      </nav>

      <section className="mt-auto">
        <div className="rounded-2xl bg-white text-black p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-black/10">
              <Image src="/titanic.webp" alt="avatar" width={40} height={40} className="h-full w-full object-cover"/>
            </div>
            <div className="text-xs">
              <div className="font-semibold">Popcorn Addict</div>
              <div className="text-black/60">4/6h viewing time</div>
            </div>
          </div>
          <Link href="#" className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-black text-white py-2 text-xs font-medium">View challenges</Link>
        </div>
      </section>
    </aside>
  );
}

function Section({ title }: { title: string }) {
  return <div className="px-2 mt-3 mb-1 text-[11px] uppercase tracking-wide text-black/50">{title}</div>;
}

function NavItem({ label, active }: { label: string; active?: boolean }) {
  return (
    <button className={`flex items-center gap-3 px-3 py-2 rounded-xl text-left ${active ? "bg-black text-white" : "hover:bg-black/5"}`}>
      <span className="inline-block w-2 h-2 rounded-full bg-current" />
      <span className="text-sm">{label}</span>
    </button>
  );
}


