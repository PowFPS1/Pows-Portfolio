"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar({ hasExamples }: { hasExamples: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-button")?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a className="wordmark" href="#home" aria-label="PowFPS1 home" onClick={() => setOpen(false)}>
          PowFPS1<span>Roblox scripter</span>
        </a>
        <button id="menu-button" aria-controls="links" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="links" data-open={open} onClick={() => setOpen(false)}>
          {hasExamples && <a href="#code">Code</a>}
          <a href="#about">About</a>
          <a href="#testimonials">Reviews</a>
        </nav>
        <a className="contact-link" href="#contact" onClick={() => setOpen(false)}>
          Commissions <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
