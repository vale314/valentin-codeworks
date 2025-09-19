"use client";
import { useState } from "react";

import Link from "next/link";

export default function OurWork() {
  const imagesArr = [
    "/assets/main01.jpg",
    "/assets/main02.jpg",
    "/assets/main03.jpg",
    "/assets/main04.jpg",
    "/assets/main05.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const next = () => setCurrentIndex((i) => (i + 1) % imagesArr.length);
  const prev = () =>
    setCurrentIndex((i) => (i - 1 + imagesArr.length) % imagesArr.length);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX == null) return;
    const endX = e.changedTouches[0].clientX;
    const deltaX = endX - touchStartX;
    const THRESHOLD = 40;

    if (deltaX > THRESHOLD) prev();
    else if (deltaX < -THRESHOLD) next();

    setTouchStartX(null);
  };

  return (
    <section className="relative w-full h-full flex flex-col text-center text-white py-20 touch-pan-y bg-[#0085FF]">
      <div className="max-w-[1370px] w-full px-4 sm:px-8 mx-auto flex flex-col items-center">
        <h1 className="text-lg sm:text-xl font-normal mb-8">Our work</h1>

        {/* Title background */}
        <div className="relative w-full h-[80px] sm:h-[100px] overflow-hidden mb-4">
          <div className="absolute left-0 bottom-full translate-y-[90%] w-full text-[3.5rem] sm:text-[5rem] md:text-[7rem] font-normal text-white whitespace-nowrap z-10">
            Some Apps
          </div>
        </div>

        {/* Project Image (swipe area) */}
        <div className="relative w-full flex justify-center">
          <div
            className="relative w-full max-w-[250px] sm:max-w-[320px] aspect-[9/16] rounded-2xl shadow-[4px_4px_166px_rgba(14,30,46,0.6)] overflow-hidden touch-pan-x"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat rounded-2xl transition-all duration-500"
              style={{ backgroundImage: `url(${imagesArr[currentIndex]})` }}
            />
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-6 gap-3">
          {imagesArr.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setCurrentIndex(i)}
              className={`w-[10px] h-[10px] border border-white rounded-full transition duration-300 ${
                i === currentIndex ? "bg-white" : "bg-transparent"
              }`}
              type="button"
            />
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col items-center justify-center mt-10 gap-4">
          {/* <button className="inline-flex items-center justify-center w-full max-w-[240px] h-10 text-base font-medium text-[#0E1E2E] bg-[#3EDF75] rounded-md transition-colors">
            View project
          </button> */}
          <Link
            href="/our-projects"
            className="inline-flex items-center justify-center w-full max-w-[240px] h-10 px-[0.2rem] text-base font-medium text-[#0E1E2E] bg-[#3EDF75] rounded-md transition-colors"
          >
            View all projects
          </Link>

          {/* <Link
            href="/our-projects"
            className="inline-flex text-base text-white underline"
          >
            View all projects
          </Link> */}
        </div>
      </div>
    </section>
  );
}
