import React from "react";
import { motion } from "motion/react";

const skills = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Java"],
  },
  {
    category: "Design",
    items: ["Figma", "UI/UX Architecture", "Human-Computer Interface"],
  },
  {
    category: "Tools",
    items: ["Git", "Vite", "Storybook", "Claude"],
  },
  {
    category: "Soft",
    items: [
      "Leadership",
      "Writing",
      "Collaboration",
      "Dedication",
      "Analytical thinking",
    ],
  },
];

export function Skills() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {skills.map((skillGroup, groupIdx) => (
        <div key={skillGroup.category} className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-[#2D3436] font-bold">
              /{groupIdx + 1}
            </span>
            <h3 className="text-xl font-bold tracking-tight uppercase text-[#2D3436]">
              {skillGroup.category}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {skillGroup.items.map((skill, skillIdx) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: groupIdx * 0.1 + skillIdx * 0.05 }}
                className="group flex items-center justify-between p-3 border border-[#2D3436]/10 bg-white/40 hover:bg-white/60 transition-all cursor-default"
              >
                <span className="text-sm text-[#2D3436]/70 group-hover:text-[#2D3436] transition-colors">
                  {skill}
                </span>
                <div className="w-1.5 h-1.5 bg-[#2D3436]/20 group-hover:bg-[#2D3436] transition-all" />
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      <div className="lg:col-span-4 mt-20 pt-12 border-t border-[#2D3436]/10 grid grid-cols-12 gap-4 opacity-40 pointer-events-none">
        <div className="col-span-8 h-px bg-[#2D3436]" />
        <div className="col-span-4 h-px bg-[#2D3436]/20" />
      </div>
    </div>
  );
}
