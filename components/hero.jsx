import Menu from "./menu";

// components/Hero.jsx
export default function Hero() {
  //
  return (
    <section
      className="relative justify-center flex flex-col w-full h-full items-center text-center py-[180px] min-h-screen overflow-visible bg-gradient-to-b from-[#0a2f2f] to-[#0f2027]"
      style={{ zIndex: "calc(1 * 1)" }}
    >
      <div className="absolute inset-0 pointer-events-none bg-cover bg-bottom -z-9 bg-cover bg-[position:center_bottom] bg-[url('/assets/background.jpg')]" />

      <Menu />

      <div className="px-6 sm:px-8 max-w-3xl">
        <h1 className="text-white text-base animate-fade-in-scale">
          Welcome to Valentin Ruiz
        </h1>
        <h2 className="mt-4 text-white animate-fade-in-scale text-[2.85rem] sm:text-5xl font-semibold leading-tight">
          We’re here to bring <br />
          <span className="text-green-400">your vision to life.</span>
        </h2>
      </div>
      <div className="absolute bottom-[130px] left-1/2 transform -translate-x-1/2 z-10">
        <button
          type="button"
          className="flex flex-col items-center gap-3 text-white"
        >
          <span className="text-sm font-normal select-none">
            Let's get to know each other
          </span>
          <div className="w-[22px] h-[22px] rounded-full border-2 border-green-400 flex justify-center items-center" />
        </button>
      </div>
    </section>
  );
}
