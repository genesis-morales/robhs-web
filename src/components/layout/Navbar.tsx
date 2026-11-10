// src/components/layout/Navbar.tsx
import { useState } from "react";
import { LogoHeader } from "@/components/icons/Assets";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[#F3ECE4] border-b border-[#1B1518]/10">
      <nav className="flex items-center justify-between max-w-6xl mx-auto px-6 py-4">

        {/* Logo */}
        <a href="/" aria-label="Profe Rob">
          <LogoHeader textColor="#1B1518" className="h-10 w-auto" />
        </a>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#1B1518]/85">
          <a href="#clases" className="hover:text-[#C20768] transition-colors">Clases</a>
          <a href="#ninos" className="hover:text-[#C20768] transition-colors">Niños</a>
          <a href="#rob" className="hover:text-[#C20768] transition-colors">Rob</a>
          <a href="#agenda" className="hover:text-[#C20768] transition-colors">Agenda</a>
          <a href="#preguntas" className="hover:text-[#C20768] transition-colors">Preguntas</a>
        </div>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#agenda"
            className="hidden md:inline-flex items-center bg-[#8E0A52] hover:bg-[#7a0947] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            Agendar clase
          </a>
          <button
            className="md:hidden text-[#1B1518]/70 hover:text-[#1B1518] p-1"
            onClick={() => setOpen(!open)}
            aria-label="Abrir menú"
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            )}
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      {open && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4 text-sm font-medium text-[#1B1518]/80 border-t border-[#1B1518]/10 pt-4 bg-[#F3ECE4]">
          <a href="#clases" onClick={() => setOpen(false)} className="hover:text-[#C20768] transition-colors">Clases</a>
          <a href="#ninos" onClick={() => setOpen(false)} className="hover:text-[#C20768] transition-colors">Niños</a>
          <a href="#rob" onClick={() => setOpen(false)} className="hover:text-[#C20768] transition-colors">Rob</a>
          <a href="#agenda" onClick={() => setOpen(false)} className="hover:text-[#C20768] transition-colors">Agenda</a>
          <a href="#preguntas" onClick={() => setOpen(false)} className="hover:text-[#C20768] transition-colors">Preguntas</a>
          <a
            href="#agenda"
            onClick={() => setOpen(false)}
            className="bg-[#8E0A52] hover:bg-[#7a0947] text-white font-semibold px-5 py-2.5 rounded-full text-center transition-colors"
          >
            Agendar clase
          </a>
        </div>
      )}
    </header>
  );
}
