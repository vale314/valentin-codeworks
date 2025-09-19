import Image from "next/image";

const sections = [
  {
    title: "Product Discovery",
    image: "/assets/website.svg",
    alt: "Product Discovery",
    description:
      "Every successful project starts with a clear vision. In this phase, we sit down with you to explore your idea, define the scope, and shape it into a practical plan. Together, we review objectives, estimate costs and timelines, and suggest the best approaches to bring your project to life. Once the strategy is set and approved, we move forward with confidence, ensuring that every step is aligned with your goals.",
  },
  {
    title: "Software Development",
    image: "/assets/website2.svg",
    alt: "Software Development",
    description:
      "We build your project from the ground up, turning the plan into a fully functional software solution. Our team of experts in design, development, and UI/UX works closely with you. Using agile methodologies, we ensure flexibility, transparency, and constant progress updates. You’ll always see how your system is evolving. Our goal is to deliver a reliable, scalable, and high-quality product that exceeds expectations.",
  },
  {
    title: "Product Delivery & Documentation",
    image: "/assets/website3.svg",
    alt: "Product Documentation Delivery",
    description:
      "This is the stage where your project is delivered as promised — a fully functional software solution built with precision. We provide clear documentation and guidance so you can use and manage your system with ease. Along with a smooth handoff and live demonstration, we make sure every feature works exactly as intended. No setbacks, no confusion — just reliable results you can trust.",
  },
];

export default function WhatWeDo() {
  return (
    <section className="relative bg-[#0E1E2E] text-white pt-[70px] sm:pt-[80px] md:pt-[100px] xl:pt-[120px] text-center sm:text-left px-4 md:px-[60px]">
      <div className="max-w-[1370px] mx-auto">
        <div className="text-[3.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[7rem] xl:text-[8.5rem] 2xl:text-[10rem] font-normal text-[#0085FF] -translate-x-2 sm:translate-x-0 text-left">
          Know what
        </div>

        <div className="mt-[120px] space-y-[120px] xl:space-y-[140px] 2xl:space-y-[180px]">
          {sections.map((section, index) => (
            <div
              key={index}
              className={`flex flex-col sm:flex-row items-center gap-8 ${
                index % 2 === 1 ? "sm:flex-row-reverse" : ""
              }`}
            >
              <div className="sm:w-auto w-full flex justify-center">
                <Image
                  src={section.image}
                  alt={section.alt}
                  width={index === 1 ? 320 : 460} // dinámico como el CSS original
                  height={320}
                  className="object-contain"
                />
              </div>
              <div className="sm:w-[60%]">
                <h2 className="text-[1.85rem] sm:text-[2.2rem] md:text-[2.75rem] xl:text-[4rem] font-medium leading-[1.1]">
                  {section.title}
                </h2>
                <p className="mt-4 text-base leading-[1.5] font-normal text-white">
                  {section.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-[3.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[7rem] xl:text-[8.5rem] 2xl:text-[10rem] font-normal text-[#0085FF] translate-x-2 sm:translate-x-0 text-right leading-[0.6] mt-[120px]">
          we do
        </div>
      </div>
    </section>
  );
}
