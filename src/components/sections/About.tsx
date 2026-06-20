"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, User } from "lucide-react";
import { portfolioConfig } from "@/data/portfolioConfig";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  const { profile, stats } = portfolioConfig;

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          tag="about me"
          title="Crafting Digital Experiences"
          subtitle="Get to know the person behind the code."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-accent-cyan/20 glow-border">
              <Image
                src={profile.profileImage}
                alt="About me"
                width={600}
                height={700}
                className="aspect-[6/7] w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-bg-primary/40 via-transparent to-accent-cyan/5" />
            </div>
            <div className="absolute -bottom-4 -right-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-accent-cyan/30 bg-bg-card glow-border">
              <User className="text-accent-cyan" size={32} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h3 className="text-2xl font-bold text-white md:text-3xl">
              {profile.name}
            </h3>
            <p className="mt-1 text-accent-cyan">{profile.role}</p>

            <p className="mt-6 leading-relaxed text-text-secondary">
              {profile.aboutLong}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-4 glow-border"
                >
                  <p className="text-2xl font-bold text-accent-cyan">{stat.value}</p>
                  <p className="mt-1 text-xs text-text-secondary">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href={profile.cvFile}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              className="mt-8 inline-flex items-center gap-2 rounded-lg border border-accent-cyan/30 px-5 py-2.5 text-sm font-medium text-accent-cyan transition-colors hover:border-accent-cyan hover:bg-accent-cyan/10"
            >
              <Download size={16} />
              Download CV
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
