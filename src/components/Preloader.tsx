import React, { useEffect, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  skip: boolean;
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ skip, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(skip);

  useEffect(() => {
    if (skip) {
      setHidden(true);
      onComplete();
      return;
    }

    const proxy = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
        onComplete();
      },
    });

    tl.to(proxy, {
      value: 100,
      duration: 0.72,
      ease: 'power3.inOut',
      onUpdate: () => {
        setProgress(Math.round(proxy.value));
      },
    }).to('#ben-preloader', {
      opacity: 0,
      duration: 0.36,
      ease: 'power2.out',
    });

    return () => {
      tl.kill();
    };
  }, [skip, onComplete]);

  if (hidden) return null;

  return (
    <div
      id="ben-preloader"
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-obsidian flex flex-col items-center justify-center px-6"
    >
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-between font-mono text-xs text-zinc-400 mb-3 tabular-nums">
          <span>Ben Balona</span>
          <span className="text-cyanlaser">{progress}%</span>
        </div>
        <div className="w-full h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div
            className="h-full origin-left bg-gradient-to-r from-cyanlaser via-white to-cyanlaser"
            style={{
              transform: `scaleX(${progress / 100})`,
              boxShadow: '0 0 18px rgba(0, 240, 255, 0.75)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
