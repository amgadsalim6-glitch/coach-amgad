interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  intro?: string;
  align?: 'start' | 'center';
}

export function SectionHeader({
  eyebrow,
  heading,
  intro,
  align = 'start',
}: SectionHeaderProps) {
  const alignClass =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-start items-start';

  return (
    <div className={`flex flex-col max-w-3xl mb-12 lg:mb-14 ${alignClass}`}>
      <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#39D5F5] mb-3">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F8FC] text-balance leading-[1.08]">
        {heading}
      </h2>
      {intro ? (
        <p className="mt-4 text-base sm:text-lg text-[#F4F8FC]/75 leading-relaxed max-w-2xl">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
