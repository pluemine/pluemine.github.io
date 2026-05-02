"use client";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const [isScrolling, setIsScrolling] = useState(false);
  const [visible, setVisible] = useState(false);

  const isScrollingRef = useRef(false);
  const hideCardTimerRef = useRef<NodeJS.Timeout | null>(null);
  const stopScrollingTimerRef = useRef<NodeJS.Timeout | null>(null);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const isNearEnds = latest < 0.005 || latest > 0.995;

    if (isNearEnds) {
      if (visible) setVisible(false);
      return;
    }

    if (!visible) setVisible(true);

    if (!isScrollingRef.current) {
      setIsScrolling(true);
      isScrollingRef.current = true;
    }

    if (stopScrollingTimerRef.current) {
      clearTimeout(stopScrollingTimerRef.current);
    }
    if (hideCardTimerRef.current) {
      clearTimeout(hideCardTimerRef.current);
    }

    stopScrollingTimerRef.current = setTimeout(() => {
      setIsScrolling(false);
      isScrollingRef.current = false;

      hideCardTimerRef.current = setTimeout(() => {
        setVisible(false);
      }, 800);
    }, 400);
  });

  useEffect(() => {
    return () => {
      if (stopScrollingTimerRef.current) {
        clearTimeout(stopScrollingTimerRef.current);
      }
      if (hideCardTimerRef.current) {
        clearTimeout(hideCardTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[120] pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              width: isScrolling ? 144 : 64,
              height: isScrolling ? 32 : 24,
            }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 24,
              mass: 1,
            }}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="bg-canvas rounded-full flex items-center justify-center px-3 shadow-premium overflow-hidden will-change-[width,height,transform,opacity]"
          >
            <div className="w-full h-1 bg-canvas-raised rounded-full relative overflow-hidden">
              <motion.div
                className="absolute inset-0 h-full bg-gradient-to-r from-accent-strong via-accent to-accent-subtle origin-left"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
