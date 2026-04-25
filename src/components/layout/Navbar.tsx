// src/components/layout/Navbar.tsx
import { useState } from "react";
import { IconMusic, IconHamburger, IconClose } from "@/components/icons/Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-[#110d17]/80 border-b border-white/5">
      <nav className="flex items-center justify-between max-w-6xl mx-auto px-6 py-4">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-bold text-white tracking-widest text-sm">
          <span className="w-9 h-9 rounded-xl bg-purple-500/20 border border-white/10 grid place-items-center">
            <IconMusic />
          </span>
          ROBERTO HERRERA
        </a>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          <a href="#clases" className="hover:text-white transition-colors">Clases</a>
          <a href="#artista" className="hover:text-white transition-colors">Artista</a>
          <a href="#agenda" className="hover:text-white transition-colors">Agenda</a>
          <a href="#preguntas" className="hover:text-white transition-colors">Preguntas</a>
        </div>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#agenda"
            className="hidden md:inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            Agendar clase
          </a>
          <button
            className="md:hidden text-white/70 hover:text-white"
            onClick={() => setOpen(!open)}
            aria-label="Abrir menú"
          >
            {open ? <IconClose /> : <IconHamburger />}
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      {open && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4 text-sm text-white/70 border-t border-white/5 pt-4">
          <a href="#clases" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Clases</a>
          <a href="#artista" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Artista</a>
          <a href="#agenda" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Agenda</a>
          <a href="#preguntas" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Preguntas</a>
          <a
            href="#agenda"
            onClick={() => setOpen(false)}
            className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-5 py-2.5 rounded-full text-center transition-colors"
          >
            Agendar clase
          </a>
        </div>
      )}
    </header>
  );
}