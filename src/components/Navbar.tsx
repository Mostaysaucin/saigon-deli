"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 shadow-lg backdrop-blur-md"
          : "py-5"
      }`}
      style={{
        backgroundColor: isScrolled
          ? "rgba(15, 46, 37, 0.95)"
          : "transparent",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="font-heading text-2xl text-[var(--text-on-dark)]">
          Saigon Deli
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-sm text-[var(--text-on-dark)] opacity-80 hover:opacity-100 hover:text-[var(--accent)] transition-all"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://order.online/en/store/SaigonDeli-28063181"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm font-medium px-5 py-2.5 rounded-lg transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--secondary)",
            }}
          >
            Order Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center"
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileOpen}
        >
          <div className="relative w-6 h-5">
            <span
              className={`absolute left-0 w-6 h-0.5 bg-[var(--text-on-dark)] transition-all duration-300 ${
                isMobileOpen ? "top-2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-2 w-6 h-0.5 bg-[var(--text-on-dark)] transition-all duration-300 ${
                isMobileOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 w-6 h-0.5 bg-[var(--text-on-dark)] transition-all duration-300 ${
                isMobileOpen ? "top-2 -rotate-45" : "top-4"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ backgroundColor: "rgba(15, 46, 37, 0.98)" }}
      >
        <div className="px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="block py-3 font-body text-base text-[var(--text-on-dark)] opacity-80 hover:opacity-100 hover:text-[var(--accent)] transition-all"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://order.online/en/store/SaigonDeli-28063181"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileOpen(false)}
            className="block py-3 mt-2 text-center font-body font-medium rounded-lg"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--secondary)",
            }}
          >
            Order Now
          </a>
        </div>
      </div>
    </header>
  );
}