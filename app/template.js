"use client";

import { motion } from "motion/react";

export default function Template({ children }) {
  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
