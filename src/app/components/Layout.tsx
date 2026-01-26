import React from "react";
import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GridContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function GridContainer({ children, className }: GridContainerProps) {
  return (
    <div
      className={cn(
        "relative min-h-screen bg-[#F3A3BD] text-[#1A1A1A] overflow-hidden selection:bg-[#2D3436] selection:text-[#F3A3BD]",
        className,
      )}
    >
      {/* Background Grid Lines - More subtle */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
            backgroundSize: "100px 100px",
          }}
        />
      </div>

      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-white rounded-full blur-[100px]"
        />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function RevealSection({ children, className, id }: RevealSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "min-h-screen flex flex-col justify-center px-6 md:px-12 py-24",
        className,
      )}
    >
      {children}
    </motion.section>
  );
}
