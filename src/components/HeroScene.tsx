import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_METRICS } from '../data/portfolioData';
import { computeDecodeFrame } from '../utils/workflowEngine';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MagneticButton } from './MagneticButton';

interface HeroSceneProps {
  ready: boolean;
}

const LINE_ONE = 'L’automatisation invisible.';
const LINE_TWO = 'Rendue tangible.';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number; // 0 = far, 1 = near
  radius: number;
}

interface SignalPulse {
  from: number;
  to: number;
  t: number;
  speed: number;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ ready }) => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beamARef = useRef<HTMLDivElement | null>(null);
  const beamBRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const [decodedLine1, setDecodedLine1] = useState(LINE_ONE);
  const [decodedLine2, setDecodedLine2] = useState(LINE_TWO);
  const [revealed, setRevealed] = useState(false);

  // Décodage typographique précis déclenché après l'entrée
  useEffect(() => {
    if (!ready) return;
    if (reducedMotion) {
      setDecodedLine1(LINE_ONE);
      setDecodedLine2(LINE_TWO);
      setRevealed(true);
      return;
    }

    setRevealed(true);
    const startTime = performance.now();
    const duration = 920;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const p1 = Math.min(1, elapsed / (duration * 0.78));
      const p2 = Math.min(1, Math.max(0, (elapsed - 160) / (duration * 0.82)));

      setDecodedLine1(computeDecodeFrame(LINE_ONE, p1, 1));
      setDecodedLine2(computeDecodeFrame(LINE_TWO, p2, 3));

      if (elapsed < duration + 180) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDecodedLine1(LINE_ONE);
        setDecodedLine2(LINE_TWO);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [ready, reducedMotion]);

  // Canvas multi-plans volumétrique + parallaxe souris/scroll
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { targetX: 0.5, targetY: 0.45, x: 0.5, y: 0.45, active: false };
    let scrollProgress = 0;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 768 ? 34 : 68;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      const depth = idx < count * 0.4 ? 0.25 : idx < count * 0.8 ? 0.62 : 1;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (0.18 + depth * 0.22),
        vy: (Math.random() - 0.5) * (0.16 + depth * 0.18),
        depth,
        radius: 0.9 + depth * 1.45,
      };
    });

    const pulses: SignalPulse[] = [];

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Lumières douces multi-plans ancrées
      const g1 = ctx.createRadialGradient(
        width * 0.34,
        height * 0.28,
        10,
        width * 0.34,
        height * 0.28,
        width * 0.48
      );
      g1.addColorStop(0, 'rgba(0, 240, 255, 0.08)');
      g1.addColorStop(1, 'rgba(0, 240, 255, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const linkDist = 115 + p.depth * 35;
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          if (Math.abs(p.depth - q.depth) > 0.45) continue;
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (0.07 + p.depth * 0.11);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(140, 232, 245, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.6 + p.depth * 0.45;
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${(0.22 + p.depth * 0.48).toFixed(3)})`;
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawStaticFrame();
      window.addEventListener('resize', () => {
        resize();
        drawStaticFrame();
      });
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX / Math.max(window.innerWidth, 1);
      mouse.targetY = e.clientY / Math.max(window.innerHeight, 1);
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = 0.5;
      mouse.targetY = 0.45;
    };

    const onScroll = () => {
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 1)));
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    let isHeroVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
        if (isHeroVisible && !document.hidden && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    let lastParallaxX = -999;
    let lastParallaxY = -999;
    let lastScroll = -999;
    let frame = 0;

    const render = () => {
      rafId = 0;
      if (!isHeroVisible || document.hidden) return;
      frame++;

      // Interpolation soyeuse du pointeur (lerp)
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      const parallaxX = (mouse.x - 0.5) * 2;
      const parallaxY = (mouse.y - 0.5) * 2;

      // Évite les recalculs de calque GPU tant que le mouvement est nul
      if (
        Math.abs(parallaxX - lastParallaxX) > 0.002 ||
        Math.abs(parallaxY - lastParallaxY) > 0.002 ||
        Math.abs(scrollProgress - lastScroll) > 0.002
      ) {
        lastParallaxX = parallaxX;
        lastParallaxY = parallaxY;
        lastScroll = scrollProgress;

        if (beamARef.current) {
          beamARef.current.style.transform = `translate3d(${(parallaxX * -24).toFixed(1)}px, ${(parallaxY * -16 - scrollProgress * 60).toFixed(1)}px, 0)`;
        }
        if (beamBRef.current) {
          beamBRef.current.style.transform = `translate3d(${(parallaxX * 20).toFixed(1)}px, ${(parallaxY * 14 - scrollProgress * 42).toFixed(1)}px, 0)`;
        }
        if (gridRef.current) {
          gridRef.current.style.transform = `translate3d(${(parallaxX * -7).toFixed(1)}px, ${(parallaxY * -5 - scrollProgress * 24).toFixed(1)}px, 0)`;
        }
      }

      ctx.clearRect(0, 0, width, height);

      // Halo suiveur subtil uniquement lorsque le pointeur interagit
      if (mouse.active) {
        const spotX = mouse.x * width;
        const spotY = mouse.y * height;
        const spot = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, 280);
        spot.addColorStop(0, 'rgba(0, 240, 255, 0.075)');
        spot.addColorStop(1, 'rgba(0, 240, 255, 0)');
        ctx.fillStyle = spot;
        ctx.fillRect(spotX - 280, spotY - 280, 560, 560);
      }

      const projected: { x: number; y: number; depth: number; radius: number }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        const px = p.x + parallaxX * (p.depth * 24);
        const py = p.y + parallaxY * (p.depth * 18) - scrollProgress * (p.depth * 55);
        projected.push({ x: px, y: py, depth: p.depth, radius: p.radius });
      }

      // Connexions cristallines avec distance au carré (sans sqrt inutile)
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const linkDist = 112 + p.depth * 36;
        const linkDistSq = linkDist * linkDist;
        for (let j = i + 1; j < projected.length; j++) {
          const q = projected[j];
          if (Math.abs(p.depth - q.depth) > 0.45) continue;
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / linkDist) * (0.06 + p.depth * 0.13);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(120, 232, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.55 + p.depth * 0.5;
            ctx.stroke();

            if (frame % 26 === 0 && pulses.length < 6 && Math.random() < 0.04) {
              pulses.push({ from: i, to: j, t: 0, speed: 0.018 + Math.random() * 0.015 });
            }
          }
        }
      }

      for (let k = pulses.length - 1; k >= 0; k--) {
        const pulse = pulses[k];
        pulse.t += pulse.speed;
        if (pulse.t >= 1) {
          pulses.splice(k, 1);
          continue;
        }
        const a = projected[pulse.from];
        const b = projected[pulse.to];
        const ix = a.x + (b.x - a.x) * pulse.t;
        const iy = a.y + (b.y - a.y) * pulse.t;
        const fade = Math.sin(pulse.t * Math.PI);
        ctx.beginPath();
        ctx.arc(ix, iy, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${(fade * 0.92).toFixed(3)})`;
        ctx.fill();
      }

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${(0.2 + p.depth * 0.56).toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      if (!document.hidden && isHeroVisible && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 pb-16 px-4 sm:px-8"
    >
      {/* Plans volumétriques multi-couches */}
      <div
        ref={beamARef}
        aria-hidden="true"
        className="volumetric-beam-a absolute -inset-12 z-0 pointer-events-none will-change-transform"
      />
      <div
        ref={beamBRef}
        aria-hidden="true"
        className="volumetric-beam-b absolute -inset-12 z-0 pointer-events-none will-change-transform"
      />
      <div
        aria-hidden="true"
        className="volumetric-core absolute inset-0 z-0 pointer-events-none"
      />
      <div
        ref={gridRef}
        aria-hidden="true"
        className="hero-grid absolute inset-0 z-0 pointer-events-none will-change-transform"
      />

      {/* Canvas réseau multi-plans interactif */}
      <canvas
        ref={canvasRef}
        data-testid="hero-canvas"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      />

      {/* Scrim vertical assurant un contraste net */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-obsidian/20 via-obsidian/35 to-obsidian z-10 pointer-events-none"
      />

      {/* Contenu principal */}
      <div className="relative z-20 max-w-5xl mx-auto w-full text-center flex flex-col items-center">
        <p
          className={`text-xs sm:text-sm font-medium tracking-wide text-zinc-300 mb-6 sm:mb-8 transition-all duration-500 ${
            revealed || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          Ben Balona <span className="text-zinc-600 mx-2">·</span> Automatisation n8n, APIs &amp; Agents IA <span className="text-zinc-600 mx-2">·</span> 2026
        </p>

        <h1
          aria-label="L’automatisation invisible. Rendue tangible."
          className="text-balance text-[clamp(2.4rem,6vw,5.25rem)] font-bold tracking-[-0.035em] leading-[1.04] mb-6 sm:mb-8 text-offwhite"
        >
          <span className="block" aria-hidden="true">{decodedLine1}</span>
          <span
            aria-hidden="true"
            className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-offwhite via-cyanlaser to-zinc-300"
          >
            {decodedLine2}
          </span>
        </h1>

        <p
          className={`max-w-2xl text-base sm:text-xl text-zinc-300 leading-relaxed mb-10 sm:mb-12 transition-all duration-700 delay-100 ${
            revealed || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          Je conçois des architectures résilientes en <strong className="font-semibold text-offwhite">n8n</strong>,{' '}
          <strong className="font-semibold text-offwhite">Python</strong> et{' '}
          <strong className="font-semibold text-offwhite">Agents IA</strong> pour transformer vos opérations manuelles en flux mesurables.
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center gap-4 transition-all duration-700 delay-150 ${
            revealed || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <MagneticButton
            href="#projets"
            strength={0.22}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-cyanlaser text-obsidian font-bold text-sm sm:text-base cta-glow hover:brightness-105 transition-colors duration-150 whitespace-nowrap"
          >
            <span>Explorer les systèmes</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </MagneticButton>

          <a
            href="#atelier"
            className="inline-flex items-center justify-center px-7 py-4 rounded-2xl optical-surface text-offwhite font-medium text-sm sm:text-base hover:border-cyanlaser/45 transition-colors duration-150 whitespace-nowrap"
          >
            Tester le simulateur
          </a>
        </div>

        {/* Rangée de preuves chiffrées pleine largeur */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-24 pt-8 border-t border-white/10 w-full max-w-3xl transition-all duration-700 delay-200 ${
            revealed || reducedMotion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {HERO_METRICS.map((metric, index) => (
            <div key={metric.label} className="text-center">
              <div
                className={`font-mono text-2xl sm:text-3xl font-semibold tabular-nums ${
                  index === 0 ? 'text-cyanlaser' : 'text-offwhite'
                }`}
              >
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 mt-1.5">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
