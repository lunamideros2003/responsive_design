import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import Hero from "@/components/Hero";
import Parties from "@/components/Parties";
import Row from "@/components/Row";
import RightRail from "@/components/RightRail";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f6fb] text-black">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-[240px_1fr] gap-2 md:gap-6">
        <Sidebar />
        <section className="flex flex-col">
          <Topbar />
          <Hero />
          <Parties />
          <Row title="Continue watching" />
        </section>
      </div>
      <RightRail />
    </main>
  );
}
