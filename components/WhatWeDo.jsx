import Image from "next/image";

const sections = [
  {
    title: "Product Discovery",
    image: "/assets/website.svg",
    alt: "Product Discovery",
    description:
      "Every great product starts with understanding. In this phase, we work closely with you to transform your ideas into a focused and actionable plan. Through collaborative workshops and strategic research, we uncover key insights, identify opportunities, and align around a shared vision. Our goal is to build clarity, momentum, and a strong foundation for everything that follows.",
  },
  {
    title: "Product Design (UX/UI process)",
    image: "/assets/website2.svg",
    alt: "Product Design",
    description:
      "At Rerter, product design is more than aesthetics — it’s about purpose, clarity, and connection. We create clean, beautiful interfaces that reflect your vision and elevate your brand. Every screen is thoughtfully crafted to guide users effortlessly, blending form and function for a seamless experience. Our design team is ready to bring your story to life with precision and care.",
  },
  {
    title: "Product Delivery & Documentation",
    image: "/assets/website3.svg",
    alt: "Product Delivery",
    description:
      "This is where the vision becomes reality — one of the most exciting stages in the process. We unveil the finished product, ready for you to explore and use with confidence. You'll receive a smooth, hassle-free handoff complete with a live demo, clear documentation, and everything you need to hit the ground running. We ensure every detail works as it should — no surprises, just results.",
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
