// src/components/sections/RobSection.tsx
import { SobreClaro } from "@/components/icons/Assets";

export default function RobSection() {
  return (
    <section id="rob" className="py-24 px-6 bg-[#F3ECE4]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">

        {/* Left — text */}
        <div className="space-y-6">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-[#1B1518] leading-tight tracking-tight">
            Hola, soy Rob.
          </h2>

          <div className="space-y-4 text-[#1B1518]/80 text-base leading-relaxed">
            <p>
              Soy músico. Toco guitarra y bajo, produzco y doy clases en San José.
              Enseño como me hubiera gustado aprender: tocando desde el primer día,
              con canciones que te gustan y la teoría justa cuando hace falta.
            </p>
            <p>
              Doy clases a niños, jóvenes y adultos, en persona o por videollamada.
              Si nunca agarraste un instrumento, yo te ayudo a comenzar.
            </p>
          </div>

          {/* Instrument tags */}
          <div className="flex flex-wrap gap-2 pt-1">
            {["Guitarra", "Bajo", "Piano", "Ukelele", "Producción"].map((inst, i) => (
              <span
                key={inst}
                className={`text-sm font-semibold ${i % 2 === 0 ? "text-[#C20768]" : "text-[#8E0A52]"}`}
              >
                {inst}{i < 4 ? " •" : ""}
              </span>
            ))}
          </div>

          {/* Logo stamp card */}
          <div className="flex items-center gap-4 pt-4">
            <SobreClaro className="w-[90px] h-[90px] rounded-xl" />
            <span className="text-sm text-[#1B1518]/60 font-medium">Rob · Profe de música</span>
          </div>
        </div>

        {/* Right — photo placeholder */}
        <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-b from-[#C8B9A8] to-[#B9AA9C]">
          <span className="absolute top-4 left-4 text-xs text-[#1B1518]/50 font-medium">
            Foto: Rob con la guitarra, en clase
          </span>
          {/* Logo watermark at bottom */}
          <div className="absolute bottom-6 left-6">
            <span className="text-xs text-[#1B1518]/40 font-heading font-bold tracking-widest uppercase">
              PRO<br/>FE<br/>ROB
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
