import { Link } from 'react-router-dom';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <Link
      to="/"
      aria-label="absolutecinema home"
      className={`inline-flex items-center gap-2.5 shrink-0 select-none ${className}`}
    >
      <img
        src="/assets/brand/logo-icon.svg"
        alt="absolutecinema icon"
        className="h-9 w-auto md:h-11 xl:h-[52px] object-contain"
      />
      <img
        src="/assets/brand/absolutecinema.svg"
        alt="absolutecinema"
        className="h-[15px] w-auto md:h-[17px] xl:h-[20px] object-contain"
      />
    </Link>
  );
}
