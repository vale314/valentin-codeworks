export default function ProjectHeroWide({
  desktopImage,
  mobileImage,
  tabletImage,
  backgroundImage = "/assets/background.jpg",
  imageAlt = "",
  title,
  description,
}) {
  return (
    <section className="relative w-full min-h-screen overflow-hidden text-white bg-[#021E3B]">
      {/* Background image */}
      {backgroundImage && (
        <div
          className="absolute inset-0 z-0 bg-cover bg-center md:bg-bottom"
          style={{
            backgroundImage: `url(${backgroundImage})`,
          }}
        />
      )}

      {/* Dark overlay para que todo se lea bien */}
      <div className="absolute inset-0 z-0 bg-[#021E3B]/35" />

      {/* Suavizado extra tipo tu Hero */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0a2f2f]/30 via-transparent to-[#021E3B]/70" />

      <div className="relative z-10">
        {/* Imagen principal del proyecto */}
        <div className="w-full pt-24 md:pt-28 lg:pt-32">
          <picture className="block w-full">
            {mobileImage && (
              <source media="(max-width: 767px)" srcSet={mobileImage} />
            )}

            {tabletImage && (
              <source media="(max-width: 1199px)" srcSet={tabletImage} />
            )}

            <source media="(min-width: 1200px)" srcSet={desktopImage} />

            <img
              src={desktopImage}
              alt={imageAlt}
              className="mx-auto block w-[74%] max-w-[620px] h-auto object-contain object-center select-none px-0 md:w-full md:max-w-[1440px] md:px-8 lg:px-12"
              draggable="false"
            />
          </picture>
        </div>

        {/* Textos */}
        <div className="px-6 pt-2 pb-24 md:pt-8 md:pb-28 lg:pt6 lg:pb-32">
          <div className="mx-auto max-w-[980px] text-center">
            <h1 className="mx-auto max-w-[920px] text-[38px] leading-[1.16] font-medium tracking-[-0.04em] text-white md:text-[48px] lg:text-[44px]">
              {title}
            </h1>

            {description && (
              <h2 className="mx-auto mt-8 max-w-[900px] text-[22px] leading-[1.45] font-normal tracking-[-0.03em] text-white/85 md:text-[26px] lg:text-[24px]">
                {description}
              </h2>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}