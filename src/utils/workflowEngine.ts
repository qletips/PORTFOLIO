/**
 * Computes 3D tilt rotation and normalized specular sheen coordinates from cursor position.
 */
export function computeTiltAndSpecular(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxTiltDeg = 6
): { rotateX: number; rotateY: number; sheenX: number; sheenY: number } {
  const safeW = Math.max(rect.width, 1);
  const safeH = Math.max(rect.height, 1);
  const relX = Math.max(0, Math.min(1, (clientX - rect.left) / safeW));
  const relY = Math.max(0, Math.min(1, (clientY - rect.top) / safeH));

  const rotateY = (relX - 0.5) * 2 * maxTiltDeg;
  const rotateX = (0.5 - relY) * 2 * maxTiltDeg;

  return {
    rotateX: Number(rotateX.toFixed(2)),
    rotateY: Number(rotateY.toFixed(2)),
    sheenX: Math.round(relX * 100),
    sheenY: Math.round(relY * 100),
  };
}

/**
 * Computes clamped magnetic displacement for interactive buttons.
 */
export function computeMagneticOffset(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  strength = 0.22,
  maxOffsetPx = 10
): { x: number; y: number } {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const rawX = (clientX - centerX) * strength;
  const rawY = (clientY - centerY) * strength;

  return {
    x: Number(Math.max(-maxOffsetPx, Math.min(maxOffsetPx, rawX)).toFixed(2)),
    y: Number(Math.max(-maxOffsetPx, Math.min(maxOffsetPx, rawY)).toFixed(2)),
  };
}

const DECODE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ·—';

/**
 * Returns a deterministic character-decode frame for kinetic hero typography.
 */
export function computeDecodeFrame(
  target: string,
  progress: number,
  seed = 0
): string {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped >= 1) return target;

  const revealCount = Math.floor(clamped * target.length);
  return target
    .split('')
    .map((char, index) => {
      if (char === ' ' || char === "'" || char === '.' || char === '’' || char === ',') return char;
      if (index < revealCount) return char;
      const glyphIndex = Math.abs(index * 7 + seed * 13 + Math.floor(clamped * 31)) % DECODE_GLYPHS.length;
      return DECODE_GLYPHS[glyphIndex];
    })
    .join('');
}
