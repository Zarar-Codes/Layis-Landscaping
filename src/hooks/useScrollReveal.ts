import { useEffect, useRef, useState } from 'react';

type ObserverCallback = () => void;

// Single shared IntersectionObserver across the entire page to minimise
// memory and observer overhead on older devices.
let sharedObserver: IntersectionObserver | null = null;
const listenerMap = new WeakMap<Element, ObserverCallback>();

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }

  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = listenerMap.get(entry.target);
            if (cb) {
              cb();
              listenerMap.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.08,
      }
    );
  }

  return sharedObserver;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !('IntersectionObserver' in window) || prefersReducedMotion();
  });

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;

    const observer = getSharedObserver();
    if (!observer) {
      setIsVisible(true);
      return;
    }

    listenerMap.set(node, () => setIsVisible(true));
    observer.observe(node);

    return () => {
      listenerMap.delete(node);
      observer.unobserve(node);
    };
  }, [isVisible]);

  return { ref, isVisible };
}

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

export function useHeroParallax() {
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (prefersReducedMotion()) return;
    // Only enable subtle parallax on fine-pointer desktop/laptop screens
    if (!window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const node = imageRef.current;
      if (!node) return;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      const offset = Math.min(y * 0.14, 90);
      node.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale3d(1.06, 1.06, 1)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return imageRef;
}
