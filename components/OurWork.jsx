import Image from "next/image";

export default function OurWork() {
  const imagesArr = [
    "/assets/thumb-large-mobile.jpg",
    "/img/projects/google-play/thumb-2.jpg",
    "/img/projects/google-play/thumb-3.jpg",
    "/img/projects/google-play/thumb-4.jpg",
    "/img/projects/google-play/thumb-5.jpg",
  ];

  // Index del slide actual (puedes actualizarlo desde un state)
  const currentIndex = 0;

  return (
    <section className="relative w-full h-full flex flex-col text-center text-white py-20 touch-pan-y bg-gradient-to-b from-[#03162A] to-[#021E3B]">
      <div className="max-w-[1370px] w-full px-4 sm:px-8 mx-auto flex flex-col items-center">
        <h1 className="text-lg sm:text-xl font-normal mb-8">Our work</h1>

        {/* Title background (Google Play text behind image) */}
        <div className="relative w-full h-[80px] sm:h-[100px] overflow-hidden mb-4">
          <div className="absolute left-0 bottom-full translate-y-[90%] w-full text-[3.5rem] sm:text-[5rem] md:text-[7rem] font-normal text-white whitespace-nowrap z-10">
            Google Play
          </div>
        </div>

        {/* Project Image */}
        <div className="relative w-full flex justify-center">
          <div className="relative w-full max-w-[250px] sm:max-w-[320px] aspect-[9/16] rounded-2xl shadow-[4px_4px_166px_rgba(14,30,46,0.6)] overflow-hidden">
            <div
              className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-no-repeat rounded-2xl"
              style={{
                backgroundImage: "url(/assets/thumb-large-mobile.jpg)",
              }}
            ></div>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-6 gap-3">
          {imagesArr.map((_, i) => (
            <div
              key={i}
              className={`w-[10px] h-[10px] border border-white rounded-full transition duration-300 ${
                i === currentIndex ? "bg-white" : "bg-transparent"
              }`}
            ></div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col items-center justify-center mt-10 gap-4">
          <button className="inline-flex items-center justify-center w-full max-w-[240px] h-10 text-base font-medium text-[#0E1E2E] bg-[#3EDF75] rounded-md transition-colors">
            View project
          </button>
          <button className="inline-flex text-base text-white underline">
            View all projects
          </button>
        </div>
      </div>
    </section>
  );
}
