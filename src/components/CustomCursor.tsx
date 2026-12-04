import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const RING = 22;
const RING_HOVER = 34;
const BOX = RING_HOVER;

const isInteractive = (target: EventTarget | null): boolean => {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      'a, button, [role="button"], label, summary, .cursor-pointer, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"]',
    ),
  );
};

const isTextField = (target: EventTarget | null): boolean => {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
};

/** True only for phones/tablets that are touch-primary (not hybrid laptops with a mouse). */
const isTouchPrimaryDevice = (): boolean => {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(hover: none) and (pointer: coarse)').matches;
};

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);
  const textMode = useRef(false);
  const visible = useRef(false);
  const rafId = useRef<number | null>(null);
  const [active, setActive] = useState(false);

  useLayoutEffect(() => {
    if (isTouchPrimaryDevice()) {
      setActive(false);
      return;
    }
    setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;

    const root = document.documentElement;
    let hidingNative = false;

    const paint = () => {
      const el = cursorRef.current;
      if (!el) {
        rafId.current = null;
        return;
      }

      const { x, y } = pos.current;
      el.style.transform = `translate3d(${x - BOX / 2}px, ${y - BOX / 2}px, 0)`;
      el.style.opacity = !visible.current || textMode.current ? '0' : '1';

      // Only hide the OS cursor once the custom one is actually on-screen
      if (visible.current && !textMode.current && !hidingNative) {
        root.classList.add('has-custom-cursor');
        hidingNative = true;
      } else if ((!visible.current || textMode.current) && hidingNative) {
        root.classList.remove('has-custom-cursor');
        hidingNative = false;
      }

      const hover = hovering.current;
      if (ringRef.current) {
        const size = hover ? RING_HOVER : RING;
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
        ringRef.current.style.borderColor = hover ? 'var(--color-accent)' : 'var(--color-text)';
        ringRef.current.style.borderStyle = hover ? 'solid' : 'dashed';
        ringRef.current.style.opacity = hover ? '1' : '0.7';
        ringRef.current.style.background = hover
          ? 'radial-gradient(circle, color-mix(in srgb, var(--color-accent) 22%, transparent) 0%, transparent 70%)'
          : 'transparent';
      }

      if (dotRef.current) {
        const d = hover ? 5 : 3;
        dotRef.current.style.width = `${d}px`;
        dotRef.current.style.height = `${d}px`;
        dotRef.current.style.backgroundColor = hover ? 'var(--color-accent)' : 'var(--color-text)';
      }

      rafId.current = null;
    };

    const schedule = () => {
      if (rafId.current != null) return;
      rafId.current = window.requestAnimationFrame(paint);
    };

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      visible.current = true;
      schedule();
    };

    const onOver = (e: MouseEvent) => {
      textMode.current = isTextField(e.target);
      hovering.current = !textMode.current && isInteractive(e.target);
      schedule();
    };

    const onLeaveWindow = () => {
      visible.current = false;
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
      root.classList.remove('has-custom-cursor');
      hidingNative = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      root.classList.remove('has-custom-cursor');
      if (rafId.current != null) cancelAnimationFrame(rafId.current);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed top-0 left-0 z-[99999]"
      style={{ width: BOX, height: BOX, opacity: 0, willChange: 'transform' }}
      aria-hidden
    >
      <div
        ref={ringRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed"
        style={{
          width: RING,
          height: RING,
          opacity: 0.7,
          borderColor: 'var(--color-text)',
          transition: 'width 150ms ease, height 150ms ease, border-color 150ms ease, background 150ms ease, opacity 150ms ease',
        }}
      />
      <div
        ref={dotRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 3,
          height: 3,
          backgroundColor: 'var(--color-text)',
          transition: 'width 150ms ease, height 150ms ease, background-color 150ms ease',
        }}
      />
    </div>
  );
};
