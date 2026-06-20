"use client";

import { motion } from "framer-motion";
import { portfolioConfig } from "@/data/portfolioConfig";

interface SectionHeadingProps {
  tag: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({
  tag,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-12 md:mb-16"
    >
      <span className="mb-3 inline-block font-mono text-sm tracking-widest text-accent-cyan uppercase">
        {"// "}
        {tag}
      </span>
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-text-secondary md:text-lg">
          {subtitle}
        </p>
      )}
      <div className="mt-6 h-px w-24 bg-gradient-to-r from-accent-cyan to-transparent" />
    </motion.div>
  );
}

export function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary">
      <div className="pointer-events-none fixed inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none fixed top-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent-cyan/5 blur-[120px]" />
      {children}
    </div>
  );
}

export function GlowButton({
  children,
  href,
  variant = "primary",
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const baseClass =
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-300 md:text-base";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent-cyan to-accent-blue text-bg-primary glow-button hover:scale-105",
    outline:
      "border border-accent-cyan/40 text-accent-cyan hover:border-accent-cyan hover:bg-accent-cyan/10 hover:glow-border",
  };

  const className = `${baseClass} ${variants[variant]}`;

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className={className}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
