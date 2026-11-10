// src/components/sections/NinosSection.tsx
import { RingsComposition, PentagramaSmall } from "@/components/icons/Assets";

const bullets = [
  "Ritmo y pulso con el cuerpo, palmas y percusión.",
  "Canto, escucha y juegos de oído.",
  "Primeros toques de piano, ukelele y guitarra.",
];

export default function NinosSection() {
  return (
    <section id="ninos" className="py-24 px-6 bg-[#F3ECE4]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left — rings + photo placeholder */}
        <div className="relative flex items-center justify-center">
          {/* Rings */}
          <div className="relative w-[340px] h-[340px] md:w-[400px] md:h-[400px] shrink-0">
            <RingsComposition className="w-full h-full" />
            {/* Photo placeholder centered inside rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[44%] h-[44%] rounded-3xl bg-[#CFC2B5] flex items-end justify-center pb-3">
                <span className="text-[9px] text-[#1B1518]/40 font-medium text-center leading-tight px-2">
                  Foto: Rob<br/>con un alumno
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right — text */}
        <div className="space-y-7">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-[#1B1518] leading-tight tracking-tight">
            Estímulo musical para niños.
          </h2>

          <p className="text-[#1B1518]/75 text-base leading-relaxed">
            Antes del instrumento vienen el oído, el ritmo y las ganas. Sesiones
            cortas y en movimiento: la música como juego.
          </p>

          <ul className="space-y-4">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <PentagramaSmall className="mt-1 shrink-0" />
                <span className="text-[#1B1518]/78 text-base leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>

          <a
            href="#agenda"
            className="inline-flex items-center gap-2 bg-[#C20768] hover:bg-[#a8065a] text-white font-semibold px-6 py-3 rounded-full transition-colors text-sm mt-2"
          >
            Agendar clase para mi hijo/a
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}
