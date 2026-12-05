
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface LoadingSequenceProps {
  onComplete: () => void;
}

export default function LoadingSequence({
  onComplete,
}: LoadingSequenceProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const first = window.setTimeout(() => setPhase(1), 700);
    const second = window.setTimeout(() => setPhase(2), 1900);
    const third = window.setTimeout(() => {
      setPhase(3);
      onComplete();
    }, 3300);

    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
      window.clearTimeout(third);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 3 && (
        <motion.div
          className="loading-sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
        >
          <div className="loading-stars" />

          <motion.div
            className="loading-earth"
            initial={{ scale: 0.08, opacity: 0 }}
            animate={{
              scale: phase >= 1 ? 1 : 0.08,
              opacity: phase >= 1 ? 1 : 0,
            }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />

          <motion.p
            className="loading-label"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, y: 0 }}
            transition={{ duration: 1 }}
          >
            PREPARING YOUR UNIVERSE
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
