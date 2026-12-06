"use client";

import { motion } from "framer-motion";
import type { ComponentProps } from "react";

export function Reveal({ children, className, delay = 0, ...props }: ComponentProps<typeof motion.div> & { delay?: number }) {
  return (
    <motion.div
      className={className}
      data-reveal=""
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
