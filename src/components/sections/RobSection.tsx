// src/components/sections/RobSection.tsx
import { LogoHeader, SobreClaro } from "@/components/icons/Assets";

export default function RobSection() {
  return (
    <section id="rob" className="bg-[#F3ECE4] px-5 pt-10 pb-16 md:px-8 md:pt-9 md:pb-24">
      <div className="mx-auto grid max-w-[1200px] items-center gap-6 md:grid-cols-2 md:gap-12">

        <div className="relative aspect-[4/5] w-full max-w-[480px] justify-self-center overflow-hidden rounded-[24px] bg-[#B9AA9C] md:col-start-2 md:row-start-1 md:rounded-[28px]">
          <img
            src="/images/hola-soy-rob.webp"
            alt="Rob tocando la guitarra eléctrica"
            width="1000"
            height="1333"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_65%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-[#1B1518]/85 to-transparent" aria-hidden="true" />
          <div className="absolute bottom-6 left-6 md:bottom-7 md:left-7" aria-hidden="true">
            <LogoHeader className="h-10 w-auto md:h-12" />
          </div>
        </div>

        <div className="space-y-5 md:col-start-1 md:row-start-1">
          <h2 className="font-heading text-4xl font-extrabold leading-none tracking-tight text-[#1B1518] md:text-5xl">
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

          <div className="flex items-center gap-6 pt-1">
            <SobreClaro className="h-auto w-28 rotate-9 md:w-[136px]" />
            <span className="text-sm text-[#1B1518]/60 font-medium">Rob · Profe de música</span>
          </div>
        </div>

      </div>
    </section>
  );
}
