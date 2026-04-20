interface SocialIconProps {
  source: string;
  size?: number;
  className?: string;
  mono?: boolean;
}

export function SocialIcon({
  source,
  size = 26,
  className = "",
  mono = false,
}: SocialIconProps) {
  const key = source.toLowerCase();
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    xmlns: "http://www.w3.org/2000/svg",
    className: `inline-block shrink-0 ${className}`,
    "aria-label": source,
  } as const;

  const bg = mono ? "transparent" : undefined;
  const fg = mono ? "currentColor" : "#fff";

  if (key === "x" || key === "twitter") {
    return (
      <svg {...common}>
        {!mono && <rect width="32" height="32" rx="16" fill="#0B0B0F" />}
        <path
          d="M19.6 9.5h2.4l-5.25 6 6.18 8.25h-4.83l-3.78-5.07-4.33 5.07H7.6l5.62-6.43L7.3 9.5h4.95l3.43 4.62L19.6 9.5Zm-.84 12.8h1.33L11.3 10.87H9.87l8.89 11.43Z"
          fill={fg}
        />
      </svg>
    );
  }

  if (key === "reddit") {
    if (mono) {
      return (
        <svg {...common} fill={fg}>
          <path d="M26 16a2.5 2.5 0 0 0-4.23-1.8 11.6 11.6 0 0 0-5.8-1.7l1-4.6 3.2.7a1.8 1.8 0 1 0 .2-1l-3.7-.8a.5.5 0 0 0-.6.4l-1.1 5.3a11.6 11.6 0 0 0-5.9 1.7A2.5 2.5 0 1 0 7.6 18a5 5 0 0 0-.1 1c0 3.7 4 6.7 8.9 6.7s8.9-3 8.9-6.7a5 5 0 0 0-.1-1 2.5 2.5 0 0 0 .8-2zM11 18a1.4 1.4 0 1 1 2.8 0 1.4 1.4 0 0 1-2.8 0zm8.1 3.8c-1 .8-2.5 1.2-3.7 1.2s-2.7-.4-3.7-1.2a.4.4 0 1 1 .5-.6c.8.6 2 1 3.2 1s2.4-.3 3.2-1a.4.4 0 1 1 .5.6zm-.2-2.3a1.4 1.4 0 1 1 1.4-1.4 1.4 1.4 0 0 1-1.4 1.4z" />
        </svg>
      );
    }
    return (
      <svg {...common}>
        <rect width="32" height="32" rx="16" fill="#FF4500" />
        <circle cx="16" cy="18" r="6.8" fill="#fff" />
        <circle cx="13.3" cy="17.6" r="0.9" fill="#FF4500" />
        <circle cx="18.7" cy="17.6" r="0.9" fill="#FF4500" />
        <path
          d="M13 20.2c.7.7 1.8 1.1 3 1.1s2.3-.4 3-1.1"
          stroke="#FF4500"
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="22.2" cy="13.5" r="1.5" fill="#fff" />
      </svg>
    );
  }

  if (key === "tg" || key === "telegram") {
    if (mono) {
      return (
        <svg {...common} fill={fg}>
          <path d="M25.7 7.9 6.4 15.3c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 11.4-7.2c.5-.3 1-.2.6.2L14 19.7l-.3 5c.6 0 .8-.2 1.1-.5l2.4-2.3 5 3.7c.9.5 1.6.3 1.8-.9l3.3-15.5c.3-1.5-.5-2.1-1.6-1.3z" />
        </svg>
      );
    }
    return (
      <svg {...common}>
        <defs>
          <linearGradient id="tg-grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#2AABEE" />
            <stop offset="100%" stopColor="#229ED9" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="16" fill="url(#tg-grad)" />
        <path
          d="M9 16.6 22.3 11.3c.6-.2 1.1.2.9.9l-2.3 10.4c-.1.6-.5.7-1 .4l-3-2.2-1.5 1.4c-.2.2-.3.3-.6.3l.2-3.1 5.7-5.1c.2-.2 0-.4-.3-.2l-7 4.4-3-0.9c-.7-.2-.7-.7.1-1Z"
          fill="#fff"
        />
      </svg>
    );
  }

  if (key === "instagram") {
    return (
      <svg {...common} fill="none" stroke={fg} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="20" height="20" rx="5" />
        <circle cx="16" cy="16" r="4.5" />
        <circle cx="22" cy="10" r="0.9" fill={fg} stroke="none" />
      </svg>
    );
  }

  if (key === "linkedin") {
    return (
      <svg {...common} fill={fg}>
        <path d="M9.4 12h3.1v10H9.4V12zm1.55-5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM14.6 12h3v1.4h.04c.42-.78 1.45-1.6 2.98-1.6 3.18 0 3.77 2.1 3.77 4.8V22H21.3v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V22H14.6V12z" />
      </svg>
    );
  }

  if (key === "opensea") {
    return (
      <svg {...common} fill={fg}>
        <path d="M16 4a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm-5.9 12.8.05-.08 2.4-3.75a.3.3 0 0 1 .5.02c.6.94.9 2.06.9 3.18 0 .36-.03.7-.08 1.05a.3.3 0 0 1-.29.24H10.4a.3.3 0 0 1-.3-.36c.02-.1.05-.2.09-.3ZM26 18.1c0 .07-.04.14-.1.18l-.3.16a5 5 0 0 0-1.75 1.66c-.26.45-.67.83-1.17 1.08-.5.24-1.07.32-1.6.2h-5.93a4.83 4.83 0 0 1-4.8-4.83V16a.28.28 0 0 1 .29-.28h2.36a.28.28 0 0 1 .29.28v.56c0 .5.4.89.88.89h1.36v-4.65H14c-.16 0-.28-.13-.28-.28 0-.13.08-.24.2-.27.43-.14 1.83-.72 2.62-2.5 0 0 .47-.83 1.34-.83.87 0 .87.83.87.83v4.7h2.04c.5 0 .87.4.87.9v1.8h-.02c.53.03 1.06-.1 1.52-.4.26-.15.47-.36.62-.62.06-.1.15-.17.26-.2.1-.04.22-.02.32.03l2.4 1.4c.1.05.17.16.17.27Z" />
      </svg>
    );
  }

  return (
    <span
      className={`inline-grid place-items-center rounded-full ${
        mono ? "" : "bg-white/10"
      } text-[0.6rem] font-semibold text-muted-foreground ${className}`}
      style={{ width: size, height: size }}
    >
      {source[0]}
    </span>
  );
}
