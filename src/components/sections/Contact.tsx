"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, MapPin } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { portfolioConfig } from "@/data/portfolioConfig";
import SectionHeading, { GlowButton } from "@/components/ui/SectionHeading";

export default function Contact() {
  const { profile, contact } = portfolioConfig;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: <Mail size={18} />,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: <Phone size={18} />,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    {
      icon: <FaLinkedin size={18} />,
      label: "LinkedIn",
      value: "Connect with me",
      href: profile.linkedin,
    },
    {
      icon: <MapPin size={18} />,
      label: "Location",
      value: profile.location,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          tag="contact"
          title={contact.heading}
          subtitle={contact.subheading}
        />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-2"
          >
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {info.href ? (
                  <a
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 glass rounded-xl p-4 transition-all hover:border-accent-cyan/30 glow-border"
                  >
                    <ContactInfoContent {...info} />
                  </a>
                ) : (
                  <div className="flex items-center gap-4 glass rounded-xl p-4 glow-border">
                    <ContactInfoContent {...info} />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 md:p-8 glow-border lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Name" name="name" placeholder="Your name" />
              <FormField
                label="Email"
                name="email"
                type="email"
                placeholder="your@email.com"
              />
            </div>
            <div className="mt-5">
              <FormField label="Subject" name="subject" placeholder="Project inquiry" />
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-text-secondary">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-lg border border-accent-cyan/15 bg-bg-primary/60 px-4 py-3 text-sm text-white placeholder:text-text-secondary/50 transition-colors outline-none focus:border-accent-cyan/40 focus:ring-1 focus:ring-accent-cyan/20"
              />
            </div>

            <div className="mt-6">
              <GlowButton type="submit" variant="primary">
                {submitted ? (
                  "Message Sent!"
                ) : (
                  <>
                    {contact.ctaText}
                    <Send size={16} />
                  </>
                )}
              </GlowButton>
            </div>

            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-sm text-accent-cyan"
              >
                Thank you! This is a frontend demo — connect via email for real inquiries.
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function ContactInfoContent({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-cyan/10 text-accent-cyan transition-colors group-hover:bg-accent-cyan/20">
        {icon}
      </span>
      <div>
        <p className="text-xs text-text-secondary">{label}</p>
        <p className="text-sm font-medium text-white transition-colors group-hover:text-accent-cyan">
          {value}
        </p>
      </div>
    </>
  );
}

function FormField({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-text-secondary">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        className="w-full rounded-lg border border-accent-cyan/15 bg-bg-primary/60 px-4 py-3 text-sm text-white placeholder:text-text-secondary/50 transition-colors outline-none focus:border-accent-cyan/40 focus:ring-1 focus:ring-accent-cyan/20"
      />
    </div>
  );
}
