// src/components/sections/HeroSection.tsx

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-[#1B1518]">
      {/* Background image */}
      <div className="absolute inset-0 -z-0">
        <img
          src="/assets/02-Portada-16x9.webp"
          alt=""
          className="w-full h-full object-cover object-center opacity-90"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#1B1518]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-28">
        <div className="max-w-2xl space-y-7">

          <h1 className="font-heading text-5xl md:text-7xl font-extrabold text-white leading-[1.02] tracking-tight">
            Clases de música para todas las edades.
          </h1>

          <p className="text-base text-[#F3ECE4]/75 max-w-lg leading-relaxed font-sans">
            Guitarra, bajo, piano, ukelele y producción. En San José o por videollamada.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#agenda"
              className="inline-flex items-center gap-2 bg-[#C20768] hover:bg-[#a8065a] text-white font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              Agendar clase
            </a>
            <a
              href="#clases"
              className="inline-flex items-center gap-2 text-white font-medium px-7 py-3.5 rounded-full border border-[#F3ECE4]/30 hover:border-[#F3ECE4]/60 transition-colors"
            >
              Ver clases
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
