import type { ReactNode } from 'react';
import { useCardTilt } from '../hooks/useCafeMotion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 4,
}: TiltCardProps) {
  const { style, onMouseMove, onMouseLeave } = useCardTilt(maxTilt);

  return (
    <div
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`h-full will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
