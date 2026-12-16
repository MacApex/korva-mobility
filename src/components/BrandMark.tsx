interface BrandMarkProps {
  variant?: 'mark' | 'lockup';
  tone?: 'auto' | 'light';
  className?: string;
}

export function BrandMark({
  variant = 'lockup',
  tone = 'auto',
  className,
}: BrandMarkProps) {
  if (variant === 'mark') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className ?? 'h-7 w-7'}
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M29.5 3.5H34.5L54.5 15L57 19.3V44.7L54.5 49L34.5 60.5H29.5L9.5 49L7 44.7V19.3L9.5 15L29.5 3.5ZM30.5 9.5L14.5 18.8L12.8 21.8V42.2L14.5 45.2L30.5 54.5H33.5L49.5 45.2L51.2 42.2V21.8L49.5 18.8L33.5 9.5H30.5Z"
          fill="#FF5500"
        />
        <path d="M20.5 19.5H26.5V44.5H20.5V19.5Z" fill="#FF5500" />
        <path d="M37 19.5H44.2L34.2 30.8H28.2L37 19.5Z" fill="#FF5500" />
        <path d="M28.2 33.2H34.5L44.5 44.5H37.2L28.2 33.2Z" fill="#FF5500" />
      </svg>
    );
  }

  const wordmarkFill = tone === 'light' ? '#F2F4F7' : 'var(--ink-primary, currentColor)';

  return (
    <svg
      viewBox="0 0 220 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? 'h-7 w-auto'}
      aria-hidden="true"
    >
      <g transform="translate(2 2) scale(0.625)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M29.5 3.5H34.5L54.5 15L57 19.3V44.7L54.5 49L34.5 60.5H29.5L9.5 49L7 44.7V19.3L9.5 15L29.5 3.5ZM30.5 9.5L14.5 18.8L12.8 21.8V42.2L14.5 45.2L30.5 54.5H33.5L49.5 45.2L51.2 42.2V21.8L49.5 18.8L33.5 9.5H30.5Z"
          fill="#FF5500"
        />
        <path d="M20.5 19.5H26.5V44.5H20.5V19.5Z" fill="#FF5500" />
        <path d="M37 19.5H44.2L34.2 30.8H28.2L37 19.5Z" fill="#FF5500" />
        <path d="M28.2 33.2H34.5L44.5 44.5H37.2L28.2 33.2Z" fill="#FF5500" />
      </g>
      <g fill={wordmarkFill}>
        <path d="M56 11H60.4V33H56V11Z" />
        <path d="M72.4 11H78L67.2 21.3H62L72.4 11Z" />
        <path d="M62.4 22.8H67.6L78.2 33H72.5L62.4 22.8Z" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M91.5 11H106.5L112 16.5V27.5L106.5 33H91.5L86 27.5V16.5L91.5 11ZM93.3 15.2L90.4 18.1V25.9L93.3 28.8H104.7L107.6 25.9V18.1L104.7 15.2H93.3Z"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M121 11H138.5L143.5 15.8V20.4L138.8 24.4H125.4V33H121V11ZM125.4 15.2V20.2H137.1L139.1 18.5V17.1L137.1 15.2H125.4Z"
        />
        <path d="M132.5 24.4H137.8L144.2 33H138.6L132.5 24.4Z" />
        <path d="M151 11H156L164 27.8L172 11H177L166.6 33H161.4L151 11Z" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M193.8 11H199.2L210 33H204.9L202.3 27.6H190.7L188.1 33H183L193.8 11ZM196.5 16.2L192.9 23.6H200.1L196.5 16.2Z"
        />
      </g>
    </svg>
  );
}
