import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Menu from "@/components/menu";
import OurProjectsHeader from "@/components/our-projects/OurProjectsHeader";
import ProjectsSection from "@/components/our-projects/ProjectsSection";

export default function OurProjectsPage() {
  return (
    <main className="min-h-screen bg-[#021E3B] text-white overflow-x-hidden">
      <Menu />
      <OurProjectsHeader />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
