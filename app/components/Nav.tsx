"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navClass = [scrolled ? "scrolled" : "", open ? "open" : ""].filter(Boolean).join(" ");

  return (
    <nav id="nav" className={navClass || undefined}>
      <a href="#" className="nav-logo">
        <Image
          src="/brand/syklomics-logo.png"
          alt="Syklomics Biotechnology"
          width={1971}
          height={770}
          priority
        />
      </a>

      <ul className={open ? "nav-links open" : "nav-links"} id="navLinks">
        <li><a href="#platform" onClick={() => setOpen(false)}>Platform</a></li>
        <li><a href="#science" onClick={() => setOpen(false)}>Science</a></li>
        <li><a href="#differentiation" onClick={() => setOpen(false)}>Edge</a></li>
        <li><a href="#team" onClick={() => setOpen(false)}>Team</a></li>
        <li><a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>Get in Touch</a></li>
      </ul>

      <button
        className="nav-toggle"
        id="navToggle"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span></span><span></span><span></span>
      </button>
    </nav>
  );
}
