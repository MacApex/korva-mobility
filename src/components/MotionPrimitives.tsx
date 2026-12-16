import React, { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export interface SplitHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  id?: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function SplitHeading({
  text,
  as = 'h2',
  id,
  className = '',
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: SplitHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });
  const Tag = as;

  if (prefersReducedMotion) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  const hasSpaces = /\s/.test(text.trim());
  const tokens = hasSpaces
    ? text.split(' ').map((word, idx, arr) => (idx < arr.length - 1 ? `${word}\u00A0` : word))
    : Array.from(text);

  const shouldReveal = immediate || isInView;

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      id={id}
      className={className}
      aria-label={text}
    >
      {tokens.map((token, idx) => (
        <span
          key={`${idx}-${token}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '105%', opacity: 0 }}
            animate={shouldReveal ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              duration: 0.52,
              delay: delay + idx * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {token}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section' | 'li';
  spotlightColor?: string;
  delay?: number;
}

const MOTION_ELEMENTS = {
  div: motion.div,
  article: motion.article,
  section: motion.section,
  li: motion.li,
} as const;

export function SpotlightCard({
  children,
  className = '',
  as = 'div',
  spotlightColor = 'rgba(255, 85, 0, 0.12)',
  delay = 0,
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const glowOpacity = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    glowOpacity.set(1);
  };

  const handlePointerLeave = () => {
    glowOpacity.set(0);
  };

  const MotionTag = MOTION_ELEMENTS[as];

  return (
    <MotionTag
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.48,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{ background, opacity: glowOpacity }}
      />
      {children}
    </MotionTag>
  );
}

export interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = 'inline-block',
  strength = 7,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, relX)) * strength);
    rawY.set(Math.max(-1, Math.min(1, relY)) * strength);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface AnimatedCounterProps {
  value: string;
  className?: string;
  duration?: number;
}

const METRIC_PATTERN = /^([^0-9-]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/;

export function AnimatedCounter({
  value,
  className = '',
  duration = 1.1,
}: AnimatedCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(spanRef, { once: true, amount: 0.35 });

  useEffect(() => {
    const node = spanRef.current;
    if (!node) return;

    const match = value.match(METRIC_PATTERN);
    if (!match || prefersReducedMotion || !isInView) {
      node.textContent = value;
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const hasCommas = numStr.includes(',');
    const dotIdx = numStr.indexOf('.');
    const decimals = dotIdx >= 0 ? numStr.length - dotIdx - 1 : 0;
    const target = Number.parseFloat(numStr.replace(/,/g, ''));

    if (!Number.isFinite(target)) {
      node.textContent = value;
      return;
    }

    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const formatted = hasCommas
          ? latest.toLocaleString('en-US', {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            })
          : latest.toFixed(decimals);
        node.textContent = `${prefix}${formatted}${suffix}`;
      },
      onComplete: () => {
        node.textContent = value;
      },
    });

    return () => controls.stop();
  }, [value, duration, isInView, prefersReducedMotion]);

  return (
    <span ref={spanRef} className={className} aria-label={value}>
      {value}
    </span>
  );
}

export interface ScrollProgressRailProps {
  className?: string;
}

export function ScrollProgressRail({ className = '' }: ScrollProgressRailProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#FF5500] ${className}`}
    />
  );
}
