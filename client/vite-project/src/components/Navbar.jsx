
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  HiMenu,
  HiX,
  HiSun,
  HiMoon,
} from "react-icons/hi";

import Logo from "./Logo";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { dark, toggleTheme } = useTheme();

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-xl"
      style={{
        background: "rgba(11,16,32,0.75)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <Logo />

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-300 hover:text-blue-400 transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">

          <button
            onClick={toggleTheme}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
              color: "var(--text)",
            }}
            aria-label="Toggle theme"
          >
            {dark ? <HiSun size={22} /> : <HiMoon size={22} />}
          </button>

          <Link
            to="/login"
            className="px-5 py-2.5 rounded-lg font-semibold text-white border border-slate-500 hover:bg-slate-800 transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-5 py-2.5 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Get Started
          </Link>

        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-3xl text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden px-6 py-5 border-t border-slate-700 bg-slate-900">

          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="text-slate-300 hover:text-blue-400"
              >
                {link.name}
              </a>
            ))}

            <button
              onClick={toggleTheme}
              className="w-full py-3 rounded-xl"
              style={{
                backgroundColor: "var(--surface)",
                color: "var(--text)",
                border: "1px solid var(--border)",
              }}
            >
              {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>

            <Link
              to="/login"
              onClick={closeMenu}
              className="text-center py-3 rounded-lg border border-slate-500 text-white"
            >
              Login
            </Link>

            <Link
              to="/signup"
              onClick={closeMenu}
              className="text-center py-3 rounded-lg bg-blue-600 text-white font-semibold"
            >
              Get Started
            </Link>

          </div>
        </div>
      )}

    </header>
  );
}

export default Navbar;
