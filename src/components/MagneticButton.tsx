import React, { useRef, useState } from 'react';
import { computeMagneticOffset } from '../utils/workflowEngine';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CommonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxOffsetPx?: number;
  ariaLabel?: string;
  testId?: string;
}

type AnchorProps = CommonProps & {
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  type?: never;
  disabled?: never;
};

type ButtonProps = CommonProps & {
  href?: undefined;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
};

export type MagneticButtonProps = AnchorProps | ButtonProps;

export const MagneticButton: React.FC<MagneticButtonProps> = (props) => {
  const {
    children,
    className = '',
    strength = 0.2,
    maxOffsetPx = 10,
    ariaLabel,
    testId,
  } = props;
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || ('disabled' in props && props.disabled)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const next = computeMagneticOffset(e.clientX, e.clientY, rect, strength, maxOffsetPx);
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => setOffset(next));
  };

  const handleLeave = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    setOffset({ x: 0, y: 0 });
  };

  const style: React.CSSProperties = reducedMotion
    ? {}
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)',
      };

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        onClick={props.onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-label={ariaLabel}
        data-testid={testId}
        style={style}
        className={`will-change-transform ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label={ariaLabel}
      data-testid={testId}
      style={style}
      className={`will-change-transform ${className}`}
    >
      {children}
    </button>
  );
};
