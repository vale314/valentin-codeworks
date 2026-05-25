export default function ProjectCtaBanner({ title, buttonTitle }) {
  return (
    <section className="w-full bg-[#071826]">
      <div className="mx-auto max-w-[1720px] px-6 py-14 sm:px-10 md:px-16 lg:px-20 lg:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-20">
          <h2 className="max-w-[760px] text-[18px] font-bold leading-[1.35] tracking-[0.06em] text-white sm:text-[22px] md:text-[26px] lg:text-[28px] xl:text-[32px]">
            {title}
          </h2>

          <button className="w-full rounded-[2px] bg-white px-6 py-5 text-center text-[14px] font-bold tracking-[0.05em] text-[#0026ff] transition hover:opacity-90 sm:text-[16px] lg:max-w-[420px] lg:py-6">
            {buttonTitle}
          </button>
        </div>
      </div>
    </section>
  );
}