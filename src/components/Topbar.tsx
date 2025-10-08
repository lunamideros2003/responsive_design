import Image from "next/image";

export default function Topbar() {
  return (
    <header className="flex items-center gap-3 px-4 md:px-6 py-4">
      <div className="hidden md:flex items-center gap-3 text-black/40">
        <button aria-label="back" className="w-8 h-8 rounded-full bg-black/5" />
        <button aria-label="forward" className="w-8 h-8 rounded-full bg-black/5" />
      </div>
      <div className="flex-1 flex items-center">
        <div className="flex-1 max-w-xl mx-auto md:mx-0">
          <div className="flex items-center gap-2 rounded-full bg-black/5 px-3 py-2">
            <span className="w-4 h-4 rounded-full bg-black/40" />
            <input aria-label="search" placeholder="Search..." className="bg-transparent outline-none text-sm w-full placeholder:text-black/40" />
          </div>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-3">
        <button className="w-8 h-8 rounded-full bg-black/5" aria-label="bell" />
        <button className="w-8 h-8 rounded-full bg-black/5" aria-label="inbox" />
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full overflow-hidden">
            <Image src="/titanic.webp" alt="avatar" width={36} height={36} className="h-full w-full object-cover" />
          </div>
          <div className="text-sm leading-tight">
            <div className="font-semibold">Ramona F.</div>
            <div className="text-black/50 text-xs">Level 12</div>
          </div>
        </div>
      </div>
    </header>
  );
}


