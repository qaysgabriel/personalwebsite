"use client";

import { motion } from "framer-motion";
import { Building2, GraduationCap } from "lucide-react";
import { portfolioConfig } from "@/data/portfolioConfig";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  const { experience, education } = portfolioConfig;

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          tag="journey"
          title="Experience & Education"
          subtitle="My professional path and academic background."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Timeline
            title="Work Experience"
            icon={<Building2 size={18} />}
            items={experience.map((item) => ({
              year: item.year,
              heading: item.role,
              subheading: item.company,
              desc: item.desc,
            }))}
          />
          <Timeline
            title="Education"
            icon={<GraduationCap size={18} />}
            items={education.map((item) => ({
              year: item.year,
              heading: item.degree,
              subheading: item.institution,
              desc: item.desc,
            }))}
          />
        </div>
      </div>
    </section>
  );
}

interface TimelineItem {
  year: string;
  heading: string;
  subheading: string;
  desc: string;
}

function Timeline({
  title,
  icon,
  items,
}: {
  title: string;
  icon: React.ReactNode;
  items: TimelineItem[];
}) {
  return (
    <div>
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-cyan/10 text-accent-cyan">
          {icon}
        </span>
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>

      <div className="relative ml-4 border-l border-accent-cyan/20 pl-8">
        {items.map((item, i) => (
          <motion.div
            key={`${item.heading}-${i}`}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="relative pb-10 last:pb-0"
          >
            <span className="absolute -left-[calc(2rem+5px)] top-1.5 flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute h-full w-full animate-pulse-glow rounded-full bg-accent-cyan/30" />
              <span className="relative h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(0,224,255,0.6)]" />
            </span>

            <span className="font-mono text-xs tracking-wider text-accent-cyan uppercase">
              {item.year}
            </span>
            <h4 className="mt-1 text-lg font-semibold text-white">{item.heading}</h4>
            <p className="text-sm text-accent-blue/80">{item.subheading}</p>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
