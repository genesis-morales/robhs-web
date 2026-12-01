// src/components/sections/NinosSection.tsx
import { RingsComposition, PentagramaSmall } from "@/components/icons/Assets";

const bullets = [
  "Ritmo y pulso con el cuerpo, palmas y percusión.",
  "Canto, escucha y juegos de oído.",
  "Primeros toques de piano, ukelele y guitarra.",
];

export default function NinosSection() {
  return (
    <section id="ninos" className="bg-[#F3ECE4] px-5 pt-6 pb-[72px] md:px-8 md:pt-9 md:pb-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:gap-10 lg:gap-[88px]">

        <div className="relative aspect-square w-full max-w-[524px] justify-self-center">
          <RingsComposition className="absolute inset-0 z-10 h-full w-full" />
          <div className="absolute inset-[25.5%] overflow-hidden rounded-[30%] bg-[#CFC2B5]">
            <img
              src="/images/estimulo-musical.webp"
              alt="Rob interpretando una canción con su guitarra eléctrica"
              width="640"
              height="853"
              loading="lazy"
              decoding="async"
              className="h-full w-full origin-[50%_75%] scale-125 object-cover object-bottom"
            />
          </div>
        </div>

        <div className="space-y-5 md:space-y-6">
          <h2 className="font-heading text-4xl font-extrabold leading-none tracking-tight text-[#1B1518] md:text-5xl">
            Estímulo musical para niños.
          </h2>

          <p className="text-[#1B1518]/75 text-base leading-relaxed">
            Antes del instrumento vienen el oído, el ritmo y las ganas. Sesiones
            cortas y en movimiento: la música como juego.
          </p>

          <ul className="space-y-3">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <PentagramaSmall className="mt-1 shrink-0" />
                <span className="text-[#1B1518]/78 text-base leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>

          <a
            href="#agenda"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-[#8E0A52] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7A0947] md:w-auto"
          >
            Agendar una sesión
          </a>
        </div>

      </div>
    </section>
  );
}
