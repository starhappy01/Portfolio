import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const projects = [
  {
    id: "01",
    title: "TBA1",
    category: "Personal Project",
    tech: ["React", "Figma", "Tailwind"],
    image: "",
    color: "border-rose-300",
  },
  {
    id: "02",
    title: "TBA2",
    category: "Personal Project",
    tech: ["Figma", "CSS"],
    image: "",
    color: "border-violet-300",
  },
  {
    id: "03",
    title: "TBA3",
    category: "Personal Project",
    tech: ["React", "[API]"],
    image: "",
    color: "border-amber-200",
  },
];

export function Projects() {
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-[10px] text-[#2D3436]/60 uppercase tracking-widest block mb-2 font-bold">
            Selected Works
          </span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-[#2D3436]">
            PROJECTS
          </h2>
        </div>
        <div className="font-mono text-xs text-[#2D3436] font-medium max-w-xs md:text-right leading-relaxed">
          Digital experiences crafted with intentionality.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group relative bg-white border border-[#2D3436]/10 hover:border-[#2D3436]/40 transition-all duration-500"
          >
            {/* Project Image */}
            <div className="aspect-square overflow-hidden bg-neutral-100">
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>

            {/* Content Bar */}
            <div className="p-6 relative">
              <div className="absolute top-0 right-6 -translate-y-1/2 w-12 h-12 bg-[#2D3436] text-white flex items-center justify-center rounded-full group-hover:bg-[#4A5568] transition-colors duration-300">
                <ArrowUpRight className="w-5 h-5" />
              </div>

              <div className="mb-4">
                <span className="font-mono text-[10px] text-[#2D3436]/60 uppercase tracking-widest">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-[#2D3436] mt-1">
                  {project.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[9px] border border-[#2D3436]/10 px-2 py-0.5 bg-neutral-50 text-[#2D3436]/60 uppercase font-bold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
