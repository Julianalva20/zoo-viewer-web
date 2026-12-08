"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Animals", href: "/animals" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="bg-[#A3AD85] text-[#35412B] shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Website logo */}
        <Link href="/" className="text-2xl font-bold">
          ZooViewer
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-medium hover:text-white transition"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/login"
            className="bg-[#65734B] text-white px-5 py-2 rounded-lg hover:bg-[#53603D] transition"
          >
            Login
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-6">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-medium hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/login"
            className="bg-[#65734B] text-white px-5 py-2 rounded-lg text-center"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}