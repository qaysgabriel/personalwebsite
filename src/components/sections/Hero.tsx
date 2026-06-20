"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolioConfig } from "@/data/portfolioConfig";
import { GlowButton } from "@/components/ui/SectionHeading";
import UnsplashImage from "@/components/ui/UnsplashImage";

export default function Hero() {
  const { profile } = portfolioConfig;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <UnsplashImage
          query={profile.unsplashQueryHero}
          alt="Hero background"
          fill
          priority
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/60 via-bg-primary/80 to-bg-primary" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-transparent to-bg-primary/90" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-cyan/20 bg-accent-cyan/5 px-4 py-1.5 font-mono text-xs tracking-wider text-accent-cyan uppercase">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-accent-cyan" />
              {profile.availableBadge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 text-4xl leading-tight font-bold tracking-tight md:text-5xl lg:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-accent-cyan to-accent-blue bg-clip-text text-transparent glow-text">
              {profile.name.split(" ")[0]}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-2 text-xl font-medium text-accent-cyan md:text-2xl"
          >
            {profile.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-text-secondary md:text-lg"
          >
            {profile.aboutShort}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <GlowButton href="#projects">View Projects</GlowButton>
            <GlowButton href="#contact" variant="outline">
              Get In Touch
            </GlowButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex items-center gap-6"
          >
            <SocialLink href={profile.linkedin} icon={<FaLinkedin size={18} />} />
            {profile.github && (
              <SocialLink href={profile.github} icon={<FaGithub size={18} />} />
            )}
            <SocialLink href={`mailto:${profile.email}`} icon={<Mail size={18} />} />
            <span className="flex items-center gap-1.5 text-sm text-text-secondary">
              <MapPin size={14} className="text-accent-cyan" />
              {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute -inset-4 rounded-2xl border border-accent-cyan/20 bg-accent-cyan/5 glow-border" />
            <div className="absolute -inset-8 rounded-3xl border border-accent-cyan/10" />
            <div className="relative overflow-hidden rounded-2xl border border-accent-cyan/30">
              <Image
                src={profile.profileImage}
                alt={profile.name}
                width={500}
                height={500}
                priority
                className="aspect-square w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 via-transparent to-accent-cyan/5" />
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 -bottom-6 glass rounded-xl px-5 py-3 glow-border"
            >
              <p className="font-mono text-2xl font-bold text-accent-cyan">
                {profile.heroBadge.value}
              </p>
              <p className="text-xs text-text-secondary">{profile.heroBadge.label}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-accent-cyan/60 transition-colors hover:text-accent-cyan"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={24} />
        </motion.div>
      </motion.a>
    </section>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.15, color: "#00e0ff" }}
      className="rounded-lg border border-accent-cyan/15 p-2.5 text-text-secondary transition-colors hover:border-accent-cyan/40 hover:bg-accent-cyan/5 hover:text-accent-cyan"
    >
      {icon}
    </motion.a>
  );
}
