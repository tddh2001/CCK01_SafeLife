interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function BrandMark({ size = 'md', showText = true }: BrandMarkProps) {
  const iconSize = size === 'lg' ? 'h-8 w-8' : size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';
  const textSize = size === 'lg' ? 'text-xl' : 'text-[17px]';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 28 28"
        fill="none"
        className={iconSize}
        aria-hidden="true"
      >
        <path
          d="M14 8.5c0-2.5 1.8-4.5 4.2-4.8"
          stroke="#1f6e4a"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M14 8.5c-.8-1.4-2.2-2.2-3.6-2.1"
          stroke="#1f6e4a"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle
          cx="14"
          cy="16.5"
          r="8"
          stroke="#1f6e4a"
          strokeWidth="2"
        />
      </svg>
      {showText && (
        <span
          className={`${textSize} font-bold tracking-tight text-fw-ink`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          FoodWise
        </span>
      )}
    </span>
  );
}
