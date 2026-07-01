import { useState } from "react";
import Butterfly from "./Butterfly";

const links = [
  { href: "#home", label: "Home" },
  { href: "#story", label: "Our Founder" },
  { href: "#workshops", label: "Workshops" },
  { href: "#community", label: "Berry Hill Community" },
  { href: "#volunteer", label: "Volunteer" },
  { href: "#connect", label: "Connect" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-sm border-b border-sage-light">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        <a href="#home" className="flex items-center gap-2 group">
          <Butterfly
            size={30}
            color="#C1795A"
            className="group-hover:animate-flutter"
          />
          <span className="font-display text-2xl text-forest tracking-wide">
            of Love and Hope
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7 font-body text-sm text-forest">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-terracotta transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-forest"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <ul className="md:hidden flex flex-col items-center gap-4 pb-5 font-body text-sm text-forest bg-cream">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export default Navbar;
