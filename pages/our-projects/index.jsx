import OurProjectsHeader from "@/components/our-projects/OurProjectsHeader";

export default function OurProjectsPage() {
  return (
    <main className="min-h-screen bg-[#021E3B] text-white overflow-x-hidden">
      <OurProjectsHeader />

      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold mb-8">All Projects</h2>

        <div className="rounded-lg border border-white/10 p-6 text-white/80">
          Empieza a construir tu listado de proyectos aquí.
        </div>
      </div>
    </main>
  );
}
