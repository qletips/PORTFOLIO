/**
 * Pure Scrollcraft math helpers driving --sc-p scroll timelines,
 * independent depth planes, and chapter selection with zero layout thrash.
 */

export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function computeSectionScrollProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  const scrollable = Math.max(rectHeight - viewportHeight, 1);
  return clampProgress(-rectTop / scrollable);
}

export function computeActiveChapter(progress: number, totalChapters: number): number {
  if (totalChapters <= 1) return 0;
  const p = clampProgress(progress);
  const raw = Math.floor(p * totalChapters);
  return Math.max(0, Math.min(totalChapters - 1, raw));
}

export function computeDepthOffset(
  normalizedPointer: number,
  scrollProgress: number,
  pointerAmplitude: number,
  scrollAmplitude: number
): { pointerPx: number; scrollPx: number } {
  const clampedPointer = Math.max(-1, Math.min(1, normalizedPointer));
  const clampedScroll = clampProgress(scrollProgress);
  return {
    pointerPx: Number((clampedPointer * pointerAmplitude).toFixed(2)),
    scrollPx: Number((-clampedScroll * scrollAmplitude).toFixed(2)),
  };
}

export function isNavbarOverLightBand(
  bandTop: number,
  bandBottom: number,
  navMidY = 44
): boolean {
  return bandTop <= navMidY && bandBottom >= navMidY;
}
