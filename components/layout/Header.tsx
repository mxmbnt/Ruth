"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

const prestationsSubLinks = [
  { href: "/prestations/massages", label: "Massages" },
  { href: "/prestations/visage", label: "Soins du Visage" },
  { href: "/prestations/epilations", label: "Épilations" },
  { href: "/prestations/ongles", label: "Onglerie" },
];

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/quisuisje", label: "Qui suis-je" },
  { href: "/prestations", label: "Prestations", hasDropdown: true },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
];

const PLANITY_URL = "https://www.planity.com";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPrestationsOpen, setIsPrestationsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-md py-3" : "py-5"
      }`}
      style={{ background: isScrolled ? undefined : "transparent" }}
    >
      <div className="container-custom px-4 md:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className={`font-script text-3xl md:text-4xl transition-colors hover:text-gold ${
              isScrolled ? "text-taupe-dark" : "text-white"
            }`}
          >
            Rituel Beauté
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setIsPrestationsOpen(true)}
                  onMouseLeave={() => setIsPrestationsOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`hover:text-gold transition-colors font-medium text-sm tracking-wide flex items-center gap-1 ${
                      isScrolled ? "text-charcoal" : "text-white"
                    }`}
                  >
                    {link.label}
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        isPrestationsOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </Link>
                  {/* Dropdown Menu */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 ${
                      isPrestationsOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    <div className="bg-white rounded-xl shadow-lg py-2 min-w-[200px] border border-taupe-light/20">
                      {prestationsSubLinks.map((subLink) => (
                        <Link
                          key={subLink.href}
                          href={subLink.href}
                          className="block px-4 py-2.5 text-charcoal hover:text-gold hover:bg-cream transition-colors text-sm"
                        >
                          {subLink.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`hover:text-gold transition-colors font-medium text-sm tracking-wide ${
                    isScrolled ? "text-charcoal" : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button href={PLANITY_URL} external variant="gold">
              Prendre RDV
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 transition-colors ${
              isScrolled ? "text-charcoal" : "text-white"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 pt-4 bg-white rounded-xl shadow-lg -mx-2 px-4">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div key={link.href}>
                    <Link
                      href={link.href}
                      className="text-charcoal hover:text-taupe transition-colors font-medium py-2 block"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                    <div className="pl-4 border-l-2 border-taupe/30 ml-2 mt-1 mb-2 space-y-1">
                      {prestationsSubLinks.map((subLink) => (
                        <Link
                          key={subLink.href}
                          href={subLink.href}
                          className="text-charcoal-light hover:text-taupe transition-colors text-sm py-1.5 block"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {subLink.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-charcoal hover:text-taupe transition-colors font-medium py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Button href={PLANITY_URL} external variant="gold" className="mt-4">
                Prendre RDV
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
