export function CafeStamp({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`cafe-stamp-wrap inline-flex items-center justify-center rounded-full bg-[#faf7f2]/95 border border-[#d8cbb9] p-1.5 shadow-[0_12px_28px_-14px_rgba(33,28,23,0.3)] ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="cafe-stamp-spin h-20 w-20 md:h-24 md:w-24"
      >
        <defs>
          <path
            id="mulakate-stamp-path"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="#211c17"
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="2.6"
          className="font-sans uppercase"
        >
          <textPath href="#mulakate-stamp-path" startOffset="0%">
            MULAKATE · THE DATE CAFÉ · RAJKOT ·
          </textPath>
        </text>
      </svg>
      <span className="pointer-events-none absolute font-serif text-xl font-bold italic text-[#9f6249] md:text-2xl">
        M
      </span>
    </div>
  );
}
