import Link from "next/link";
import { useState, useEffect } from "react";

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full h-[70px] flex items-center z-40 px-4 md:px-8 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow text-black"
            : "bg-transparent text-white"
        }`}
      >
        <div className="flex items-center justify-between w-full max-w-screen-xl mx-auto">
          {/* LOGO */}
          <Link className="cursor-pointer" href="/">
            <span className="text-xl font-bold">Valentin Ruiz</span>
          </Link>

          {/* BOTÓN MENÚ */}
          <button
            onClick={() => setIsOpen(true)}
            className="flex flex-col items-center justify-center w-[22px] space-y-1 transition-transform duration-300 cursor-pointer"
          >
            <span
              className={`block h-[2px] w-full ${
                isScrolled ? "bg-black" : "bg-white"
              }`}
            ></span>
            <span
              className={`block h-[2px] w-full ${
                isScrolled ? "bg-black" : "bg-white"
              }`}
            ></span>
          </button>
        </div>
      </header>

      {/* Fullscreen Menu */}
      {isOpen && (
        <nav className="fixed top-0 left-0 w-full h-screen z-40 bg-white flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out">
          {/* Fondo blanco */}
          <div className="absolute inset-0 bg-white transition duration-500" />

          {/* Botón cerrar */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-black text-2xl"
          >
            ✕
          </button>

          {/* Navegación */}
          <ul className="z-10 space-y-12 text-3xl font-semibold text-gray-400">
            {[
              { name: "Home", link: "/" },
              { name: "Our projects", link: "/our-projects" },
            ].map((item, i) => (
              <li key={i}>
                <Link
                  href={item.link}
                  className={`flex flex-col items-center transition-opacity duration-300 ${
                    i === 0
                      ? "text-gray-900 opacity-100"
                      : "text-gray-400 opacity-40"
                  }`}
                >
                  {item.name}
                  <div
                    className={`mt-2 h-[1px] w-[100px] ${
                      i === 0 ? "bg-gray-800" : "bg-gray-300"
                    }`}
                  ></div>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
