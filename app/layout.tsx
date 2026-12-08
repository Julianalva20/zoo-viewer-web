/*
 * Author: Julian Knight-Alvarez
 * Date: December 7, 2026
 * Description:
 * This file is the layout shared by every page.
 * Inputs: the current page, passed in as children.
 * Processing: it wraps the page with the login provider, navbar and footer.
 * It also sets the site title and description.
 * Output: the full HTML document.
 * Updated December 8, 2026 by Yassine Ouzzi: added AuthProvider.
 */

import type { Metadata } from "next";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "ZooViewer",
  description: "Discover and explore the animal kingdom.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#F8F7F0] text-[#35412B]">

        <AuthProvider>
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
        </AuthProvider>

      </body>
    </html>
  );
}