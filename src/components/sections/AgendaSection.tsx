// src/components/sections/AgendaSection.tsx

const steps = [
  { n: "1", label: "Escogé el instrumento" },
  { n: "2", label: "Presencial o virtual" },
  { n: "3", label: "Escogé día y hora" },
];

export default function AgendaSection() {
  return (
    <section id="agenda" className="relative py-24 px-6 bg-[#1B1518] overflow-hidden">
      {/* Subtle noise overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC42NSIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjbikiIG9wYWNpdHk9IjEiLz48L3N2Zz4=')]" aria-hidden="true" />

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-10">
        <div className="space-y-4">
          <h2 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Agendá tu primera clase.
          </h2>
          <p className="text-[#F3ECE4]/72 text-base leading-relaxed">
            Escogé instrumento, modalidad y horario. Si preferís, escribile a Rob por WhatsApp.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col items-start w-fit mx-auto gap-6">
          {steps.map((step) => (
            <div key={step.n} className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full border border-[#F3ECE4]/30 flex items-center justify-center text-sm font-bold text-[#F3ECE4]/80 shrink-0">
                {step.n}
              </span>
              <span className="text-sm font-medium text-[#F3ECE4]/80">{step.label}</span>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 w-full max-w-sm mx-auto">
          <a
            href="https://calendly.com/rherrera1609"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#C20768] hover:bg-[#a8065a] text-white font-semibold px-8 py-4 rounded-full transition-colors"
          >
            Ver disponibilidad
          </a>
          <a
            href="https://wa.me/50663309423?text=Hola%2C%20estoy%20interesado%20en%20agendar%20una%20clase"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 text-white font-semibold px-8 py-4 rounded-full border border-[#F3ECE4]/30 hover:border-[#F3ECE4]/60 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
