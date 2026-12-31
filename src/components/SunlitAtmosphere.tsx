const MOTES = [
  { top: '14%', left: '8%', size: 10, delay: '0s', duration: '11s', color: 'rgba(211,162,140,0.45)' },
  { top: '34%', left: '22%', size: 6, delay: '-3s', duration: '13s', color: 'rgba(166,110,88,0.28)' },
  { top: '20%', left: '48%', size: 14, delay: '-5.5s', duration: '15s', color: 'rgba(232,216,196,0.65)' },
  { top: '62%', left: '14%', size: 8, delay: '-2s', duration: '12.5s', color: 'rgba(211,162,140,0.38)' },
  { top: '76%', left: '38%', size: 7, delay: '-7s', duration: '14s', color: 'rgba(166,110,88,0.24)' },
  { top: '18%', left: '84%', size: 12, delay: '-4s', duration: '13.5s', color: 'rgba(211,162,140,0.4)' },
  { top: '68%', left: '90%', size: 9, delay: '-6s', duration: '12s', color: 'rgba(232,216,196,0.55)' },
] as const;

export function SunlitAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {MOTES.map((mote, index) => (
        <span
          key={index}
          className="bokeh-mote absolute rounded-full blur-[1px]"
          style={{
            top: mote.top,
            left: mote.left,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            backgroundColor: mote.color,
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
        />
      ))}
    </div>
  );
}
