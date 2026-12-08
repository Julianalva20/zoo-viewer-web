/*
 * Author: Julian Knight-Alvarez
 * Date: December 7, 2026
 * Description:
 * This component displays the navigation bar on every page.
 * Inputs: the login and isAdmin from AuthContext.
 * Processing: it shows extra links to members and admins, and logs out.
 * A menu button replaces the links on small screens.
 * Output: the site links, and either a Login or a Log out button.
 * Updated December 8, 2026 by Yassine Ouzzi: login, favorites and admin links.
 */

"use client";

import Link from "next/link";
import { useContext, useState } from "react";
import { AuthContext } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const { session, isAdmin } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Animals", href: "/animals" },
    { name: "About", href: "/about" },
    ...(session ? [{ name: "Favorites", href: "/favorites" }] : []),
    ...(isAdmin ? [{ name: "Admin", href: "/admin" }] : []),
  ];

  // Log out; AuthProvider updates every page
  const handleLogOut = async () => {
    setMenuOpen(false);
    await supabase.auth.signOut();
  };

  return (
    <nav className="bg-[#A3AD85] text-[#35412B] shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Website logo */}
        <Link href="/" className="text-2xl font-bold">
          ZooViewer
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-medium hover:text-white transition"
            >
              {link.name}
            </Link>
          ))}

          {session ? (
            <>
              <span className="text-sm">{session.user.email}</span>
              <button
                onClick={handleLogOut}
                className="bg-[#65734B] text-white px-5 py-2 rounded-lg hover:bg-[#53603D] transition"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="bg-[#65734B] text-white px-5 py-2 rounded-lg hover:bg-[#53603D] transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="lg:hidden flex flex-col gap-4 px-6 pb-6">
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

          {session ? (
            <button
              onClick={handleLogOut}
              className="bg-[#65734B] text-white px-5 py-2 rounded-lg"
            >
              Log out ({session.user.email})
            </button>
          ) : (
            <Link
              href="/login"
              className="bg-[#65734B] text-white px-5 py-2 rounded-lg text-center"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}