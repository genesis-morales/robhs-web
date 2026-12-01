// src/components/sections/HeroSection.tsx

export default function HeroSection() {
  return (
    <section className="relative flex items-end overflow-hidden bg-[#1B1518] md:min-h-[clamp(650px,61vw,880px)]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/02-Portada-16x9.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-x-0 -top-[184px] h-[615px] w-full object-cover object-[10%_center] md:-top-[clamp(88px,11vw,160px)] md:h-full md:object-left"
        />
        <div className="absolute inset-x-0 top-64 h-44 bg-linear-to-b from-transparent to-[#1B1518] md:inset-y-auto md:bottom-[clamp(88px,11vw,160px)] md:h-3/5" />
      </div>

      <div className="relative mx-auto w-full max-w-[1264px] px-5 pt-[304px] pb-9 md:px-8 md:pt-0 md:pb-20">
        <div className="max-w-3xl space-y-5 md:space-y-6">

          <h1 className="font-heading text-[42px] font-extrabold leading-[0.94] tracking-tight text-white md:text-[clamp(46px,4.15vw,60px)]">
            Clases de<br className="md:hidden" />{" "}música para<br />{" "}todas las<br className="md:hidden" />{" "}edades.
          </h1>

          <p className="text-base text-[#F3ECE4]/75 max-w-lg leading-relaxed font-sans">
            Guitarra, bajo, piano, ukelele y producción. En San José o por videollamada.
          </p>

          <div className="flex flex-col gap-2.5 md:flex-row md:gap-4">
            <a
              href="#agenda"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#C20768] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#a8065a]"
            >
              Agendar clase
            </a>
            <a
              href="#clases"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-[#F3ECE4]/30 px-6 py-3 font-medium text-white transition-colors hover:border-[#F3ECE4]/60"
            >
              Ver clases
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
