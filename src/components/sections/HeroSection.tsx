type HeroProps = {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaSecondaryText?: string;
  ctaLink?: string;
};

export default function HeroSection({
  title,
  subtitle,
  ctaText,
  ctaSecondaryText = "Ver clases",
  ctaLink = "#agenda",
}: HeroProps) {
  return (
    <section className="relative py-28 px-6 overflow-hidden">

      {/* Gradiente de fondo */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-purple-600/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-purple-900/20 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Columna izquierda */}
        <div className="space-y-7">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-purple-300 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full">
            Clases de música
          </span>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.06]">
            {title}
          </h1>

          <p className="text-base text-white/60 max-w-lg leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-wrap gap-4 pt-1">
            <a
              href={ctaLink}
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              {ctaText}
            </a>
            <a
              href="#clases"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-medium px-6 py-3 rounded-full border border-white/10 transition-colors"
            >
              {ctaSecondaryText}
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { label: "Piano", sub: "Principiantes" },
              { label: "Guitarra", sub: "Cualquier nivel" },
              { label: "Ukelele", sub: "Cualquier nivel" },
              { label: "Producción", sub: "Cualquier nivel" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white/3 border border-white/7 rounded-2xl p-3"
              >
                <strong className="block text-sm font-bold text-white">
                  {s.label}
                </strong>
                <span className="text-xs text-white/50">{s.sub}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Columna derecha — imagen */}
        <div className="hidden md:block rounded-2xl overflow-hidden border border-white/8 shadow-2xl shadow-purple-900/20">
          <img
            src="/images/robhs.jpg"
            alt="Guitarrista tocando en un escenario con luces moradas"
            width="866"
            height="487"
            loading="lazy"
            className="w-full object-cover aspect-square object-[center_20%]"
          />
          <div className="bg-white/3 px-4 py-3 border-t border-white/7">
            <span className="text-xs text-white/50">
              Artista nacional · Guitarra · Bajo · Ukelele · Producción · Piano
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}