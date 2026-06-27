"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Send, Download, Phone } from "lucide-react";
import { PERSONAL_INFO } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { fadeInUp } from "@/lib/animations";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Simulate form submit endpoint post
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute top-[20%] left-[10%] w-80 h-80 rounded-full bg-blue-500/5 blur-[120px] -z-10 animate-pulse-glow" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Get In Touch" subtitle="Contact Me" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact info cards */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="font-heading text-2xl font-bold text-white mb-6">
              Contact Information
            </h3>

            {/* Email card */}
            <GlassCard className="p-6 border border-border flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-white/5 border border-border">
                <Mail className="text-blue-400" size={22} />
              </div>
              <div>
                <span className="block text-xs text-text-secondary font-semibold uppercase tracking-wider mb-0.5">
                  Email Me
                </span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm font-mono text-white hover:text-blue-400 transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </GlassCard>

            {/* Location card */}
            <GlassCard className="p-6 border border-border flex items-center gap-4">
              <div className="p-3.5 rounded-xl bg-white/5 border border-border">
                <MapPin className="text-purple-400" size={22} />
              </div>
              <div>
                <span className="block text-xs text-text-secondary font-semibold uppercase tracking-wider mb-0.5">
                  Location
                </span>
                <span className="text-sm text-white">
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </GlassCard>

            {/* Resume button */}
            <div className="pt-4">
              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-border bg-white/5 hover:bg-white/10 text-white font-semibold transition-all flex items-center justify-center gap-2"
              >
                Download My Resume <Download size={16} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Modern Contact Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7"
          >
            <GlassCard className="p-8 border border-border relative">
              <h3 className="font-heading text-xl font-bold text-white mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-text-secondary">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white/5 text-sm text-white placeholder-text-muted focus:bg-white/10 focus:border-blue-500 focus:outline-none transition-all"
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-400 font-medium">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-text-secondary">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white/5 text-sm text-white placeholder-text-muted focus:bg-white/10 focus:border-blue-500 focus:outline-none transition-all"
                      placeholder="johndoe@example.com"
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-400 font-medium">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-text-secondary">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white/5 text-sm text-white placeholder-text-muted focus:bg-white/10 focus:border-blue-500 focus:outline-none transition-all"
                    placeholder="Project Inquiry / Job Opportunity"
                  />
                  {errors.subject && (
                    <span className="text-[10px] text-red-400 font-medium">
                      {errors.subject}
                    </span>
                  )}
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-text-secondary">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white/5 text-sm text-white placeholder-text-muted focus:bg-white/10 focus:border-blue-500 focus:outline-none transition-all resize-none"
                    placeholder="Hi, I'd love to chat about..."
                  />
                  {errors.message && (
                    <span className="text-[10px] text-red-400 font-medium">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Status prompts */}
                {submitStatus === "success" && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                    Message sent successfully! I'll get back to you soon.
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold">
                    Failed to send message. Please try again.
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 font-semibold text-sm text-white shadow-glow-blue flex items-center justify-center gap-2 hover:-translate-y-[2px] disabled:opacity-50 disabled:pointer-events-none transition-all"
                >
                  {isSubmitting ? (
                    "Sending Message..."
                  ) : (
                    <>
                      Send Message <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
