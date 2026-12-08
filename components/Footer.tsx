import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#A3AD85] text-[#35412B]">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-8">

        {/* Website information */}
        <div>
          <h2 className="text-2xl font-bold">
            ZooViewer
          </h2>

          <p className="mt-2 max-w-sm text-[#35412B]">
            Discover wildlife, explore different species,
            and learn more about the animal kingdom.
          </p>
        </div>

        {/* Footer navigation */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold">
            Quick Links
          </h3>

          <Link href="/" className="hover:text-white transition">
            Home
          </Link>

          <Link href="/animals" className="hover:text-white transition">
            Animals
          </Link>

          <Link href="/about" className="hover:text-white transition">
            About
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#87936B] text-center py-4 text-sm">
        © {new Date().getFullYear()} ZooViewer.
        All rights reserved.
      </div>
    </footer>
  );
}