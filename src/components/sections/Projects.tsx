"use client";

import { motion } from "framer-motion";
import { ExternalLink, FolderKanban } from "lucide-react";
import { portfolioConfig } from "@/data/portfolioConfig";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Projects() {
  const { projects } = portfolioConfig;

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-bg-secondary/50" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          tag="portfolio"
          title="Featured Projects"
          subtitle="Selected works that showcase my skills and creativity."
        />

        <div className="space-y-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group glass rounded-2xl p-6 transition-all duration-300 hover:border-accent-cyan/30 glow-border md:p-8"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-cyan/10 font-mono text-sm font-bold text-accent-cyan">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-bold text-white transition-colors group-hover:text-accent-cyan md:text-2xl">
                          {project.title}
                        </h3>
                        <FolderKanban
                          size={18}
                          className="text-accent-cyan/40 transition-colors group-hover:text-accent-cyan"
                        />
                      </div>
                      <p className="mt-1 text-sm text-accent-blue/70">
                        {project.category}
                      </p>
                      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary md:text-base">
                        {project.desc}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-accent-cyan/15 bg-accent-cyan/5 px-3 py-1 font-mono text-xs text-accent-cyan/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <motion.a
                  href={project.link}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-accent-cyan/25 px-4 py-2.5 text-sm font-medium text-accent-cyan transition-colors hover:border-accent-cyan hover:bg-accent-cyan/10"
                >
                  View Project
                  <ExternalLink size={14} />
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
