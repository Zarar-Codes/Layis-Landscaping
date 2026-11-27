import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

type RevealVariant = 'up' | 'fade' | 'scale' | 'line';

interface RevealProps {
  children?: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  as?: ElementType;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: 'reveal reveal-up',
  fade: 'reveal reveal-fade',
  scale: 'reveal reveal-scale',
  line: 'reveal-line',
};

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  as: Component = 'div',
}: RevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const style: CSSProperties | undefined =
    delay > 0 ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Component
      ref={ref}
      style={style}
      className={`${VARIANT_CLASS[variant]} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
