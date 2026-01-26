import React from "react";
import { motion } from "motion/react";
import { Terminal, Cpu, Layout as LayoutIcon, Globe } from "lucide-react";

export function Intro() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
      <div className="lg:col-span-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 flex items-center gap-3"
        >
          <div className="h-px w-12 bg-[#2D3436]" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#2D3436] font-medium">
            Digital Portfolio
          </span>
        </motion.div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter mb-8 text-[#2D3436]">
          <motion.span
            className="block"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            KHUSHI
          </motion.span>
          <motion.span
            className="block italic font-light"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            SHASHIDHAR
          </motion.span>
        </h1>

        <div className="max-w-xl">
          <p className="text-lg md:text-xl text-[#2D3436] font-medium leading-relaxed opacity-80">
            Frontend Developer & amateur UX Designer focusing on{" "}
            <span className="border-b-2 border-[#2D3436]">
              clean structural logic
            </span>{" "}
            and <span className="italic">intentional aesthetics.</span>
          </p>
        </div>
      </div>

      {/* <div className="lg:col-span-4 grid grid-cols-2 gap-4">
        {[
          { label: "Design", value: "Bauhaus Core", icon: Globe },
          { label: "Stack", value: "React / Motion", icon: Cpu },
          { label: "Focus", value: "Interface / UX", icon: LayoutIcon },
          { label: "Status", value: "Active_01", icon: Terminal },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.1 }}
            className="p-5 border border-[#2D3436]/20 bg-white/20 backdrop-blur-sm group hover:bg-white/40 transition-all duration-300"
          >
            <item.icon className="w-5 h-5 mb-4 text-[#2D3436]/60 group-hover:text-[#2D3436] transition-colors" />
            <div className="text-[10px] uppercase tracking-widest text-[#2D3436]/60 mb-1 font-bold">
              {item.label}
            </div>
            <div className="font-mono text-xs text-[#2D3436] font-bold">
              {item.value}
            </div>
          </motion.div>
        ))}
      </div> */}
    </div>
  );
}
