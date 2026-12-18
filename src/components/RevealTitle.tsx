"use client";

import React from "react";
import { motion } from "framer-motion";

interface RevealLineProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export const RevealLine = ({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: RevealLineProps) => {
  return (
    <motion.span
      className={`block ${className}`}
      initial={{ opacity: 0, y: 24 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: "some" },
          })}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.span>
  );
};
