// src/components/sections/AgendaSection.tsx

const steps = [
  { n: "1", label: "Escogé el instrumento" },
  { n: "2", label: "Presencial o virtual" },
  { n: "3", label: "Escogé día y hora" },
];

export default function AgendaSection() {
  return (
    <section id="agenda" className="relative overflow-hidden bg-[#1B1518] px-5 py-16 md:px-8 md:py-28 lg:py-[200px]">
      {/* Subtle noise overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC42NSIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjbikiIG9wYWNpdHk9IjEiLz48L3N2Zz4=')]" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl space-y-5 md:space-y-9 md:text-center">
        <div className="space-y-4">
          <h2 className="font-heading text-4xl font-extrabold leading-none tracking-tight text-[#F3ECE4] md:text-5xl">
            Agendá tu primera clase.
          </h2>
          <p className="text-[#F3ECE4]/72 text-base leading-relaxed">
            Escogé instrumento, modalidad y horario. Si preferís, escribile a Rob por WhatsApp.
          </p>
        </div>

        {/* Steps */}
        <ol className="hidden flex-wrap justify-center gap-x-8 gap-y-3 md:flex">
          {steps.map((step) => (
            <li key={step.n} className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-[#C20768] text-sm font-bold text-[#F3ECE4]" aria-hidden="true">
                {step.n}
              </span>
              <span className="text-sm font-medium text-[#F3ECE4]/80">{step.label}</span>
            </li>
          ))}
        </ol>

        {/* Buttons */}
        <div className="flex flex-col justify-center gap-3 md:flex-row md:gap-4">
          <a
            href="https://calendly.com/rherrera1609"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#C20768] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#a8065a]"
          >
            Ver disponibilidad
          </a>
          <a
            href="https://wa.me/50663309423?text=Hola%2C%20estoy%20interesado%20en%20agendar%20una%20clase"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-[#F3ECE4]/30 px-6 py-3 font-semibold text-white transition-colors hover:border-[#F3ECE4]/60"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
