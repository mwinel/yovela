"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navigationLinks } from "../../lib/navigation";

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className="arrow"
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

export default function SiteHeader() {
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const transparentAtTop = pathname === "/" && !scrolled;
  const reducedMotion = useReducedMotion();
  const transition = { duration: reducedMotion ? 0 : 0.25 };

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 48);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menuOpen]);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${transparentAtTop ? " bg-transparent!" : ""}`}
    >
      <Link
        className="brand gap-0!"
        href="/"
        aria-label="Yovela International Christian School home"
      >
        <motion.span
          className="block shrink-0 overflow-hidden"
          initial={false}
          animate={{
            width: scrolled ? 0 : "auto",
            opacity: scrolled ? 0 : 1,
          }}
          transition={transition}
          aria-hidden={scrolled}
        >
          <span className="block pr-5 max-[1150px]:pr-3 max-[600px]:pr-[9px] max-[360px]:pr-1.5">
            <Image
              src="/yovela-logo.svg"
              width={72}
              height={76}
              alt="Yovela school logo"
              className="school-logo max-w-none"
            />
          </span>
        </motion.span>
        <motion.span
          className="text-2xl leading-[1.1] font-bold"
          initial={false}
          animate={{ fontSize: scrolled ? "1.25rem" : "1.5rem" }}
          transition={transition}
        >
          Yovela International
          <span className="block">Christian School</span>
        </motion.span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigationLinks.map(([label, path]) => (
          <Link
            key={path}
            href={path}
            className="font-medium"
            aria-current={pathname === path ? "page" : undefined}
          >
            <span className="nav-label">{label}</span>
          </Link>
        ))}
      </nav>
      <button
        ref={menuButton}
        className="menu-button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span /> <span />
      </button>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        {navigationLinks.map(([label, path]) => (
          <Link
            key={path}
            href={path}
            aria-current={pathname === path ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span className="nav-label">{label}</span>
            <Arrow />
          </Link>
        ))}
      </nav>
    </header>
  );
}
