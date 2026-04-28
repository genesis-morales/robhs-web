// src/components/sections/Services.tsx

type Service = {
  name: string;
  description: string;
  level: "Cualquier nivel" | "Principiantes";
};

const services: Service[] = [
    {
    name: "Piano",
    level: "Principiantes",
    description:
      "Ruta clara para empezar desde cero. Bases sólidas, sin saltarse pasos, sin perderse en el camino.",
  },
  {
    name: "Guitarra",
    level: "Cualquier nivel",
    description:
      "Para quienes ya tocan y quieren trabajar técnica, ejecución e interpretación con criterio real.",
  },
  {
    name: "Bajo",
    level: "Cualquier nivel",
    description:
      "Groove, precisión y musicalidad. Enfocado en entender el rol del instrumento dentro de un proyecto.",
  },
    {
    name: "Ukelele",
    level: "Cualquier nivel",
    description:
      "Ideal para empezar en el mundo de los instrumentos de cuerda. Acordes, ritmo y canciones reales desde la primera clase.",
  },
  {
    name: "Producción musical",
    level: "Cualquier nivel",
    description:
      "Para artistas que quieren producir mejor, profesionalizar su proceso y entender su propio sonido.",
  },
];

const levelStyles: Record<Service["level"], string> = {
  "Cualquier nivel": "bg-blue-500/15 text-blue-300 border border-blue-500/20",
  "Principiantes": "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20",
};

export default function Services() {
  return (
    <section id="clases" className="py-24 px-6">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Encabezado */}
        <div className="space-y-3 max-w-xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-purple-300 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full">
            Oferta de clases
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Elegí lo que querés aprender.
          </h2>
          <p className="text-white/55 text-base leading-relaxed">
            Cada clase tiene un enfoque definido y está pensada para un nivel
            específico. Sin cursos genéricos, sin promesas vacías.
          </p>
        </div>

        {/* Grid de tarjetas */}
        <div className="grid sm:grid-cols-2 gap-4">
          {services.map((service) => (
            <article
              key={service.name}
              className="bg-white/3 border border-white/7 rounded-2xl p-6 space-y-4 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold text-white">
                  {service.name}
                </h3>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full shrink-0 ${levelStyles[service.level]}`}
                >
                  {service.level}
                </span>
              </div>
              <p className="text-sm text-white/55 leading-relaxed">
                {service.description}
              </p>
              <a
                href="#agenda"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors"
              >
                Agendar clase
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}