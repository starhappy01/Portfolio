import React from "react";
import { GridContainer, RevealSection } from "./components/Layout";
import { Intro } from "./components/Intro";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Navigation, StatusBar } from "./components/Nav";
import { motion } from "motion/react";

export default function Home() {
  return (
    <GridContainer>
      <Navigation />

      <main className="max-w-7xl mx-auto">
        <RevealSection id="intro">
          <Intro />
        </RevealSection>

        <RevealSection id="projects" className="min-h-auto py-32">
          <Projects />
        </RevealSection>

        <RevealSection id="skills" className="min-h-auto py-32">
          <div className="mb-12">
            <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest block mb-2">
              Technical Capabilities
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
              SKILL_SET
            </h2>
          </div>
          <Skills />
        </RevealSection>

        {/* Contact / Footer Section */}
        <RevealSection
          id="contact"
          className="min-h-[60vh] flex flex-col items-center justify-center text-center"
        >
          <div className="space-y-8">
            <motion.div whileHover={{ scale: 1.05 }} className="inline-block">
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter hover:text-[#2D3436]/60 transition-colors cursor-pointer text-[#2D3436] italic font-light">
                CONNECT_WITH_ME
              </h2>
            </motion.div>
            <p className="font-mono text-[#2D3436]/60 text-[10px] max-w-md mx-auto leading-relaxed uppercase tracking-widest font-bold"></p>
            <div className="flex justify-center gap-8 md:gap-12">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-base md:text-lg uppercase tracking-[0.2em] text-[#2D3436]/80 hover:text-[#F3A3BD] hover:bg-[#2D3436] transition-all duration-200 ease-out px-4 py-2 font-bold cursor-pointer"
              >
                LinkedIn
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-base md:text-lg uppercase tracking-[0.2em] text-[#2D3436]/80 hover:text-[#F3A3BD] hover:bg-[#2D3436] transition-all duration-200 ease-out px-4 py-2 font-bold cursor-pointer"
              >
                GitHub
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-base md:text-lg uppercase tracking-[0.2em] text-[#2D3436]/80 hover:text-[#F3A3BD] hover:bg-[#2D3436] transition-all duration-200 ease-out px-4 py-2 font-bold cursor-pointer"
              >
                Resume
              </motion.a>
            </div>
          </div>
        </RevealSection>
      </main>

      <StatusBar />
    </GridContainer>
  );
}
