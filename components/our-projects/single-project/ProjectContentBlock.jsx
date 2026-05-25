import Image from "next/image";

export default function ProjectContentBlock({
  title = "Process:",
  image,
  imageAlt = "",
  imageCaption,
  paragraphs = [],
}) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1680px] px-8 py-10 sm:px-10 md:px-12 lg:px-16">
        <div className="w-full lg:ml-[4%] lg:w-[86%] xl:w-[82%]">
          {title && (
            <h2 className="mb-8 text-[30px] font-normal leading-[1.1] tracking-[-0.02em] text-[#1f242b] sm:text-[34px] md:mb-12 md:text-[38px] lg:text-[42px]">
              {title}
            </h2>
          )}

          {image && (
            <figure className="mb-8 md:mb-12">
              <div className="relative w-full overflow-hidden">
                <Image
                  src={image}
                  alt={imageAlt}
                  width={1600}
                  height={900}
                  className="h-auto w-full object-cover"
                />
              </div>

              {imageCaption && (
                <figcaption className="mt-4 text-[12px] leading-[1.6] text-[#607080] sm:text-[13px]">
                  {imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="space-y-8 md:space-y-10 lg:space-y-12">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[340px] text-[15px] font-normal leading-[1.7] tracking-[0.01em] text-[#42566a] sm:max-w-[500px] sm:text-[16px] md:max-w-none md:text-[18px] md:leading-[1.75] lg:text-[20px] xl:text-[21px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}