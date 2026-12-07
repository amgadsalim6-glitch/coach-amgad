interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const sizeClasses =
    size === 'lg'
      ? 'text-2xl sm:text-3xl tracking-[0.14em]'
      : size === 'sm'
        ? 'text-lg tracking-[0.12em]'
        : 'text-xl sm:text-2xl tracking-[0.12em]';

  return (
    <span
      dir="ltr"
      className={`font-display font-extrabold uppercase whitespace-nowrap shrink-0 select-none inline-flex items-baseline gap-1.5 ${sizeClasses} ${className}`}
    >
      <span className="text-[#F4F8FC]">COACH</span>
      <span className="text-[#39D5F5]">AMGAD</span>
    </span>
  );
}
