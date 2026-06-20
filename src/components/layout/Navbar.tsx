"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioConfig } from "@/data/portfolioConfig";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = portfolioConfig.navLinks.map((link) =>
        link.href.replace("#", "")
      );

      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? "glass py-3 shadow-lg" : "bg-transparent py-5"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="group flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent-cyan/30 bg-accent-cyan/10 font-mono text-sm font-bold text-accent-cyan transition-colors group-hover:border-accent-cyan group-hover:glow-border">
              {portfolioConfig.profile.name.charAt(0)}
            </span>
            <span className="hidden text-sm font-semibold text-white sm:block">
              {portfolioConfig.profile.name.split(" ")[0]}
              <span className="text-accent-cyan">.</span>
            </span>
          </motion.a>

          <ul className="hidden items-center gap-1 md:flex">
            {portfolioConfig.navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-accent-cyan"
                        : "text-text-secondary hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-2 -bottom-0.5 h-px bg-accent-cyan"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <GlowButtonSmall
            href="#contact"
            onClick={() => handleNavClick("#contact")}
          >
            Hire Me
          </GlowButtonSmall>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg border border-accent-cyan/20 p-2 text-accent-cyan transition-colors hover:border-accent-cyan/50 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[60px] z-40 glass mx-4 rounded-xl p-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {portfolioConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="block rounded-lg px-4 py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-accent-cyan/5 hover:text-accent-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function GlowButtonSmall({
  children,
  href,
  onClick,
}: {
  children: React.ReactNode;
  href: string;
  onClick: () => void;
}) {
  return (
    <motion.a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className="hidden rounded-lg border border-accent-cyan/40 bg-accent-cyan/10 px-5 py-2 text-sm font-semibold text-accent-cyan transition-all hover:border-accent-cyan hover:glow-border md:inline-flex"
    >
      {children}
    </motion.a>
  );
}
