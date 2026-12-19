import { useEffect, useRef } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

interface StickyWhatsAppProps {
  onOpenBooking: () => void;
}

const MAGNETIC_PROXIMITY_PX = 20;
const MAX_PULL_X = 8;
const MAX_PULL_Y = 6;

export function StickyWhatsApp({ onOpenBooking }: StickyWhatsAppProps) {
  const prefersReducedMotion = useReducedMotion();
  const anchorRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const el = anchorRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const withinBoundary =
        event.clientX >= rect.left - MAGNETIC_PROXIMITY_PX &&
        event.clientX <= rect.right + MAGNETIC_PROXIMITY_PX &&
        event.clientY >= rect.top - MAGNETIC_PROXIMITY_PX &&
        event.clientY <= rect.bottom + MAGNETIC_PROXIMITY_PX;

      if (!withinBoundary) {
        rawX.set(0);
        rawY.set(0);
        return;
      }

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const halfSpanX = rect.width / 2 + MAGNETIC_PROXIMITY_PX;
      const halfSpanY = rect.height / 2 + MAGNETIC_PROXIMITY_PX;

      const normalizedX = Math.max(-1, Math.min(1, (event.clientX - centerX) / halfSpanX));
      const normalizedY = Math.max(-1, Math.min(1, (event.clientY - centerY) / halfSpanY));

      rawX.set(normalizedX * MAX_PULL_X);
      rawY.set(normalizedY * MAX_PULL_Y);
    };

    const handlePointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [prefersReducedMotion, rawX, rawY]);

  return (
    <motion.div
      ref={anchorRef}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-5 right-5 z-40"
    >
      <motion.div style={prefersReducedMotion ? undefined : { x: springX, y: springY }}>
        <motion.button
          type="button"
          onClick={onOpenBooking}
          aria-label="Open WhatsApp appointment and shade consultation booking"
          animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: 3.4,
                  delay: 0.7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          className="group inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 bg-[#131317]/95 backdrop-blur-md border border-[#D4AF7A]/55 text-[#F6F3EE] hover:bg-[#D4AF7A] hover:text-[#0F0F11] transition-colors duration-150 shadow-[0_12px_36px_rgba(0,0,0,0.55)] whitespace-nowrap"
        >
          <MessageCircle
            className="w-4 h-4 text-[#D4AF7A] group-hover:text-[#0F0F11] transition-colors shrink-0"
            aria-hidden="true"
          />
          <span className="text-xs font-medium tracking-[0.1em]">WhatsApp Booking</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
