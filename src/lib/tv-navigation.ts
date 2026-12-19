export type Direction = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown';
export type FocusRect = { left: number; top: number; width: number; height: number };

/** Choose the nearest control ahead, preferring controls aligned on the same row/column. */
export function nextFocusIndex(current: FocusRect, candidates: FocusRect[], direction: Direction): number {
  const horizontal = direction === 'ArrowLeft' || direction === 'ArrowRight';
  const sign = direction === 'ArrowLeft' || direction === 'ArrowUp' ? -1 : 1;
  const cx = current.left + current.width / 2;
  const cy = current.top + current.height / 2;
  let best = -1;
  let score = Infinity;
  candidates.forEach((rect, index) => {
    const dx = rect.left + rect.width / 2 - cx;
    const dy = rect.top + rect.height / 2 - cy;
    const ahead = (horizontal ? dx : dy) * sign;
    if (ahead <= 1) return;
    const cross = Math.abs(horizontal ? dy : dx);
    const aligned = horizontal
      ? rect.top < current.top + current.height && rect.top + rect.height > current.top
      : rect.left < current.left + current.width && rect.left + rect.width > current.left;
    const value = ahead + cross * 3 + (aligned ? 0 : 10000);
    if (value < score) { score = value; best = index; }
  });
  return best;
}

/** Installed only by the APK entry, leaving mouse/touch behavior on the website unchanged. */
export function installTVNavigation(): () => void {
  const selector = 'a[href],button:not(:disabled),input:not(:disabled),[tabindex="0"]';
  const handleKey = (event: KeyboardEvent) => {
    const scope = document.querySelector('[role="dialog"]') ?? document;
    const controls = Array.from(scope.querySelectorAll<HTMLElement>(selector)).filter(element =>
      element.getClientRects().length > 0 && !element.closest('[inert],[aria-hidden="true"]')
    );
    const active = document.activeElement;
    if (event.key === 'Enter' && active instanceof HTMLElement && active.matches('button,a[href]')) {
      event.preventDefault();
      if (!event.repeat) active.click();
      return;
    }
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    if (active instanceof HTMLInputElement && !active.readOnly) return;
    event.preventDefault();
    if (!(active instanceof HTMLElement) || !controls.includes(active)) {
      controls[0]?.focus();
      return;
    }
    const siblings = controls.filter(element => element !== active);
    const index = nextFocusIndex(active.getBoundingClientRect(), siblings.map(element => element.getBoundingClientRect()), event.key as Direction);
    const next = siblings[index];
    if (next) {
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'auto' });
    }
  };
  document.addEventListener('keydown', handleKey);
  return () => document.removeEventListener('keydown', handleKey);
}
