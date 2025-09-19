export default function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      className="relative flex flex-col bg-[#0E1F2E] py-20 overflow-hidden"
      style={{ paddingLeft: "3%", paddingRight: "7%" }}
    >
      {/* Encabezado superior */}
      <div className="container mx-auto mb-auto px-4">
        <div className="text-5xl sm:text-[4rem] md:text-[5rem] font-normal text-primary leading-[0.8] md:translate-x-0 sm:translate-x-[-30px]">
          Know
        </div>
      </div>

      {/* Contenido principal */}
      <div className="container mx-auto px-4 flex flex-wrap items-baseline">
        {/* Título About us (mobile) */}
        <div className="w-full flex justify-end mb-16 md:hidden order-2">
          <div className="text-5xl sm:text-[4rem] md:text-[5rem] font-normal text-primary leading-[0.8] translate-x-[30px]">
            about us
          </div>
        </div>

        {/* Texto y CTA */}
        <div className="w-full md:w-1/2 order-3 md:order-1 flex items-center justify-center">
          <div className="max-w-sm text-center md:text-left">
            <h1 className="text-5xl md:text-4xl font-bold leading-tight text-white">
              Turning your <br /> vision into reality
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white">
              We’re glad you’re here.
              <br />
              <br />
              Valentin CodeWorks is a software development studio focused on
              building high-quality web and desktop applications. We combine
              native technologies, custom algorithms, and exceptional UI/UX
              design to deliver solutions tailored to your needs. Alongside our
              digital marketing expertise, we take your idea from concept to
              launch—transforming it into a real-world project that stands out.
            </p>
            {/* <a
              href="/about"
              className="inline-flex mt-4 text-white text-base font-medium underline"
            >
              Know more about us
            </a> */}
          </div>
        </div>

        {/* Imagen */}
        <div className="w-full md:w-1/2 order-1 md:order-2 flex items-center justify-center relative">
          <img
            src="/assets/whoweare.jpg"
            alt="Office"
            className="rounded-lg relative 
               my-[50px] 
               md:my-0 
               md:max-w-[400px] 
               md:relative 
               md:-top-[40px] 
               md:mb-[-40px]"
          />
          <div className="absolute top-[22%] left-0 w-[805px] h-full bg-[url('/assets/logo-image.svg')] bg-no-repeat bg-left-top bg-[length:100%] pointer-events-none opacity-100 translate-x-0 z-0" />
        </div>
      </div>

      {/* Encabezado inferior (desktop) */}
      <div className="container mx-auto px-4 hidden md:flex mt-auto justify-end">
        <div className="text-5xl sm:text-[4rem] md:text-[5rem] font-normal text-primary leading-none">
          about us
        </div>
      </div>
    </section>
  );
}
