interface CafeSteamMarkProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function CafeSteamMark({
  tone = 'light',
  className = '',
}: CafeSteamMarkProps) {
  const strokeColor = tone === 'light' ? '#d8a88b' : '#9f6249';
  const cupColor = tone === 'light' ? '#f2ece2' : '#211c17';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 56"
      fill="none"
      className={`h-12 w-14 ${className}`}
    >
      {/* Animated rising curling coffee aroma lines */}
      <path
        d="M22 26 C18 20, 26 14, 22 6"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
        className="steam-path"
      />
      <path
        d="M32 24 C28 17, 36 12, 32 3"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        className="steam-path steam-path-delay-1"
      />
      <path
        d="M42 26 C38 20, 46 14, 42 7"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
        className="steam-path steam-path-delay-2"
      />
      {/* Delicate ceramic espresso cup & saucer */}
      <path
        d="M15 31 H45 V38 C45 44.6274 39.6274 50 33 50 H27 C20.3726 50 15 44.6274 15 38 V31 Z"
        stroke={cupColor}
        strokeWidth="1.4"
      />
      <path
        d="M45 34 H48.5 C51.5376 34 54 36.4624 54 39.5 C54 42.5376 51.5376 45 48.5 45 H43.5"
        stroke={cupColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M11 52.5 H49"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
