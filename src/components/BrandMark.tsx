interface BrandMarkProps {
  tone?: 'dark' | 'light';
}

export function BrandMark({ tone = 'dark' }: BrandMarkProps) {
  const isLight = tone === 'light';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          stroke={isLight ? '#F7F7F5' : '#181A19'}
          strokeOpacity={isLight ? '0.45' : '0.3'}
          strokeWidth="1.25"
        />
        <path
          d="M9.5 8.5V23.5H18.5"
          stroke={isLight ? '#F7F7F5' : '#181A19'}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <path
          d="M15.5 11.5V19.5H23"
          stroke={isLight ? '#B7C9BE' : '#234232'}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
      </svg>
      <span
        className={`font-display text-[1.35rem] font-semibold tracking-tight leading-none ${
          isLight ? 'text-[#F7F7F5]' : 'text-[#181A19]'
        }`}
      >
        Layis Landscaping
      </span>
    </span>
  );
}
