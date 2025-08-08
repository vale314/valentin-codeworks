// components/OurProjectsHeader.jsx
export default function OurProjectsHeader() {
  return (
    <section
      className="
        relative w-full overflow-hidden
        flex items-center justify-center text-center
        min-h-[220px] pt-[60px]
        text-white bg-[#0E1E2E]
      "
    >
      {/* Imagen de fondo */}
      <div
        className="
          absolute inset-0
          pointer-events-none
          bg-cover bg-bottom
        "
        style={{
          backgroundImage: "url('/assets/background.jpg')",
        }}
      />

      {/* Contenido */}
      <div className="relative z-10 px-6 w-full max-w-[1200px]">
        <h1 className="text-[3rem] sm:text-[3.5rem] font-semibold leading-none">
          Our projects
        </h1>
        <div className="mt-3 h-[4px] w-40 bg-[#3EDF75] mx-auto rounded-full" />
      </div>
    </section>
  );
}
