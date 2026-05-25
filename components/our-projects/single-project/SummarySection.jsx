export default function SummarySection({
  title = "Summary:",
  items = [],
  className = "",
}) {
  return (
    <section className={`w-full bg-white py-12 md:py-16 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">
        <h2 className="mb-10 text-4xl font-semibold tracking-tight text-[#202228] md:text-5xl lg:text-6xl">
          {title}
        </h2>

        <ul className="grid gap-9 md:gap-10">
          {items.map((row, rowIndex) => (
            <li
              key={rowIndex}
              className="grid gap-7 md:grid-cols-2 md:gap-14 lg:gap-20"
            >
              {row.map((item, itemIndex) => (
                <div key={itemIndex}>
                  <p className="mb-2 text-base font-bold leading-tight text-[#202228] md:text-lg">
                    {item.label}
                  </p>

                  <p className="text-xl font-medium leading-snug text-[#202228] md:text-2xl">
                    {item.value}
                  </p>
                </div>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}