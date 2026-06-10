"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type MotionSectionProps = {
  children: ReactNode;
  className?: string;
};

export function MotionSection({ children, className }: MotionSectionProps) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

export function StaggerGrid({
  children,
  className,
}: MotionSectionProps) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({
  children,
  className,
}: MotionSectionProps) {
  return <div className={className ? `h-full ${className}` : "h-full"}>{children}</div>;
}
