"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { Search, Globe, Home, User, Laptop, Briefcase, Award, Mail, Sparkles } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const { toggleTheme } = useTheme();

  // Handle Ctrl/Cmd + K shortcut toggle
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleLink = (selector: string) => {
    setOpen(false);
    const element = document.getElementById(selector);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-bg-secondary border border-border rounded-2xl overflow-hidden shadow-glass"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Global Command Menu" className="flex flex-col h-[330px]">
          <div className="flex items-center border-b border-border px-4 py-3 gap-2">
            <Search className="text-text-muted" size={18} />
            <Command.Input
              autoFocus
              placeholder="Type a command or search section..."
              className="w-full bg-transparent border-none text-white placeholder-text-muted focus:outline-none text-sm"
            />
          </div>

          <Command.List className="overflow-y-auto p-2 space-y-1 scrollbar-thin">
            <Command.Empty className="text-xs text-text-muted text-center py-6">
              No results found.
            </Command.Empty>

            {/* Navigation Group */}
            <Command.Group heading="Navigation" className="text-[10px] font-mono text-text-muted font-semibold uppercase tracking-wider px-3 py-1.5">
              <Command.Item
                onSelect={() => handleLink("home")}
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer transition-colors"
              >
                <Home size={16} /> Home
              </Command.Item>
              <Command.Item
                onSelect={() => handleLink("about")}
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer transition-colors"
              >
                <User size={16} /> About Me
              </Command.Item>
              <Command.Item
                onSelect={() => handleLink("skills")}
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer transition-colors"
              >
                <Laptop size={16} /> Skills
              </Command.Item>
              <Command.Item
                onSelect={() => handleLink("projects")}
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer transition-colors"
              >
                <Briefcase size={16} /> Projects
              </Command.Item>
              <Command.Item
                onSelect={() => handleLink("experience")}
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer transition-colors"
              >
                <Award size={16} /> Experience
              </Command.Item>
              <Command.Item
                onSelect={() => handleLink("contact")}
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer transition-colors"
              >
                <Mail size={16} /> Contact
              </Command.Item>
            </Command.Group>

            {/* Actions Group */}
            <Command.Group heading="Preferences & Quick Actions" className="text-[10px] font-mono text-text-muted font-semibold uppercase tracking-wider px-3 py-1.5 pt-3">
              <Command.Item
                onSelect={() => {
                  setOpen(false);
                  toggleTheme();
                }}
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer transition-colors"
              >
                <Sparkles size={16} /> Toggle Theme Light / Dark
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  setOpen(false);
                  window.open("https://github.com/jagdishuikey", "_blank");
                }}
                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer transition-colors"
              >
                <Globe size={16} /> Visit GitHub Profile
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
