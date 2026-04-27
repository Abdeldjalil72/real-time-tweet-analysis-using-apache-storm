"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";

export function CountUp({
  value,
  duration = 0.8,
  format,
}: {
  value: number;
  duration?: number;
  format?: (n: number) => string;
}) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (latest) => Math.round(latest));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(mv, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [duration, mv, value]);

  useMotionValueEvent(rounded, "change", (latest) => {
    setDisplay(latest);
  });

  return (
    <motion.span>
      {format ? format(display) : String(display)}
    </motion.span>
  );
}

