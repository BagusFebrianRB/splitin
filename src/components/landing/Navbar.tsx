"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <span className="text-2xl font-bold text-slate-900">SplitIn</span>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              asChild
              className="font-semibold text-md text-green-600 border rounded-xl hover:text-green-500"
            >
              <Link href="/register">Daftar</Link>
            </Button>

            <Button
              asChild
              className="font-semibold text-md bg-green-600 hover:bg-green-500 text-white rounded-xl"
            >
              <Link href="/login">Masuk</Link>
            </Button>
          </div>

          {/* Hamburger button */}
          <button
            className="md:hidden p-2 text-slate-900"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="flex flex-col gap-2 px-8 py-4">
            <Button
              asChild
              variant="ghost"
              className="justify-center font-semibold text-green-600 border rounded-lg hover:text-green-500"
              onClick={() => setOpen(false)}
            >
              <Link href="/register">Daftar</Link>
            </Button>

            <Button
              asChild
              className="justify-center font-semibold bg-green-500 hover:bg-green-600 text-white rounded-lg"
              onClick={() => setOpen(false)}
            >
              <Link href="/login">Masuk</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
