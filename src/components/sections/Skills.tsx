"use client";

import { motion } from "framer-motion";
import { Code2, Briefcase } from "lucide-react";
import { portfolioConfig } from "@/data/portfolioConfig";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Skills() {
  const { skills } = portfolioConfig;

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-bg-secondary/50" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          tag="skills"
          title="Technical Arsenal"
          subtitle="A blend of coding expertise and professional competencies."
        />

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <SkillGroup
            title="Coding Skills"
            icon={<Code2 size={20} />}
            items={skills.coding}
            delay={0}
          />
          <SkillGroup
            title="Professional Skills"
            icon={<Briefcase size={20} />}
            items={skills.professional}
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}

function SkillGroup({
  title,
  icon,
  items,
  delay,
}: {
  title: string;
  icon: React.ReactNode;
  items: readonly { name: string; percentage: number }[];
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className="glass rounded-2xl p-6 md:p-8 glow-border"
    >
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-cyan/10 text-accent-cyan">
          {icon}
        </span>
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>

      <div className="space-y-6">
        {items.map((skill, i) => (
          <SkillBar key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

function SkillBar({
  skill,
  index,
}: {
  skill: { name: string; percentage: number };
  index: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-white">{skill.name}</span>
        <span className="font-mono text-xs text-accent-cyan">{skill.percentage}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-bg-primary/80">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.08, ease: "easeOut" }}
          className="relative h-full rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue"
        >
          <div className="absolute inset-0 rounded-full shadow-[0_0_12px_rgba(0,224,255,0.5)]" />
        </motion.div>
      </div>
    </div>
  );
}
