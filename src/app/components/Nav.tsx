import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

export function Navigation() {
  const navItems = ["Intro", "Projects", "Skills", "Contact"];
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 md:p-8 flex justify-between items-center pointer-events-none">
      <div className="pointer-events-auto">
        <motion.div
          whileHover={{ scale: 1.05 }}
          onMouseEnter={() => setIsLogoHovered(true)}
          onMouseLeave={() => setIsLogoHovered(false)}
          className="bg-[#2D3436] text-[#F3A3BD] px-3 py-1 flex items-center justify-center font-bold text-2xl tracking-tighter"
        >
          <span className="mb-0.5">K</span>
          {isLogoHovered && (
            <motion.div
              className="w-[3px] h-[18px] bg-[#F3A3BD] ml-1 mb-0.5"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: "linear",
                times: [0, 0.5, 0.5, 1],
              }}
            />
          )}
        </motion.div>
      </div>

      <div className="hidden md:flex gap-1 pointer-events-auto">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(item)}
            className="px-6 py-2 text-[10px] uppercase tracking-[0.3em] font-mono text-[#2D3436]/60 hover:text-[#2D3436] hover:bg-white/40 border border-transparent hover:border-[#2D3436]/10 transition-all cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="w-[54px]"></div>
    </nav>
  );
}

export function StatusBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress((currentScroll / totalScroll) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#F3A3BD]/80 backdrop-blur-md border-t border-[#2D3436]/10 flex flex-col pointer-events-none">
      <motion.div
        className="h-0.5 bg-[#2D3436]"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="p-4 flex justify-between items-center text-[10px] font-mono text-[#2D3436]/60 uppercase tracking-widest">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2D3436]/40 animate-pulse" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:block">
            Interaction_Depth: {Math.round(scrollProgress)}%
          </div>
          <div className="text-[#2D3436] font-medium">© 2026</div>
        </div>
      </div>
    </div>
  );
}
