// src/components/sections/FAQSection.tsx
"use client";
import { useState } from "react";

const faqs = [
  {
    q: "¿Las clases son presenciales o virtuales?",
    a: "Las dos. Lo escogés al agendar.",
  },
  {
    q: "¿Desde qué edad se puede tomar clases?",
    a: "No hay restricción. Guitarra, bajo, ukelele y producción para todos los niveles; piano solo para principiantes desde cero.",
  },
  {
    q: "¿Necesito tener instrumento propio?",
    a: "Sí. Para practicar entre clases es necesario tener acceso al instrumento.",
  },
  {
    q: "¿Cuánto dura cada clase?",
    a: "Se coordina directamente al agendar según disponibilidad.",
  },
  {
    q: "¿Cómo funciona el estímulo musical?",
    a: "Son sesiones para niños pequeños enfocadas en ritmo, oído y movimiento, antes de aprender un instrumento formal.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="preguntas" className="bg-[#F3ECE4] px-5 py-[68px] md:px-8 md:py-28">
      <div className="mx-auto max-w-[1200px] space-y-7 md:space-y-10">
        <h2 className="max-w-[9ch] font-heading text-4xl font-extrabold leading-none tracking-tight text-[#1B1518] md:max-w-none md:text-5xl">
          Preguntas frecuentes.
        </h2>

        <div>
          {faqs.map((faq, i) => (
            <div key={faq.q} className={`border-t border-[#1B1518]/20 ${i === faqs.length - 1 ? "border-b" : ""}`}>
              <button
                className="w-full flex items-start justify-between gap-6 py-5 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-medium leading-snug text-[#1B1518] transition-colors group-hover:text-[#8E0A52]">
                  {faq.q}
                </span>
                <span className="shrink-0 mt-0.5 text-[#8E0A52]" aria-hidden="true">
                  {open === i ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14"/></svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                  )}
                </span>
              </button>
              {open === i && (
                <p className="pb-5 text-[#1B1518]/75 text-base leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
