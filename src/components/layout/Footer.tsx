"use client";

import { motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";
import { portfolioConfig } from "@/data/portfolioConfig";

export default function Footer() {
  const { profile } = portfolioConfig;
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-accent-cyan/10 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-1.5 text-sm text-text-secondary"
        >
          &copy; {year} {profile.name}. Built with
          <Heart size={14} className="text-accent-cyan" />
          using Next.js
        </motion.p>

        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-cyan/20 text-accent-cyan transition-colors hover:border-accent-cyan hover:bg-accent-cyan/10 hover:glow-border"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      </div>
    </footer>
  );
}
