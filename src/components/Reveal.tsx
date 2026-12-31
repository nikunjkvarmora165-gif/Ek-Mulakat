import { ReactNode, useEffect, useRef, useState } from 'react';

type RevealVariant =
  | 'fade-up'
  | 'fade-in'
  | 'scale-soft'
  | 'slide-left'
  | 'slide-right'
  | 'clip-up';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [fromDir, setFromDir] = useState<'bottom' | 'top'>('bottom');

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const minVisiblePx = Math.min(window.innerHeight * 0.12, 80);
            if (
              entry.intersectionRatio >= 0.06 ||
              entry.intersectionRect.height >= minVisiblePx
            ) {
              setVisible(true);
            }
          } else {
            // Only reset when completely outside the viewport to avoid edge flicker
            setFromDir(entry.boundingClientRect.top < 0 ? 'top' : 'bottom');
            setVisible(false);
          }
        }
      },
      {
        threshold: [0, 0.06, 0.12],
        rootMargin: '0px',
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-variant={variant}
      data-from={fromDir}
      style={
        visible && delay > 0 ? { transitionDelay: `${delay}ms` } : undefined
      }
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
