// src/components/sections/Services.tsx
import { Pentagrama, StickerNuevo } from "@/components/icons/Assets";

type Service = {
  name: string;
  level: string;
  levelTag?: "Principiantes" | "Cualquier nivel" | "Niños";
  description: string;
  isNew?: boolean;
};

const services: Service[] = [
  {
    name: "Piano",
    level: "Principiantes",
    levelTag: "Principiantes",
    description: "Para empezar desde cero: postura, lectura básica y tus primeras canciones.",
  },
  {
    name: "Guitarra",
    level: "Cualquier nivel",
    levelTag: "Cualquier nivel",
    description: "Desde los primeros acordes hasta técnica e interpretación. Con las canciones que vos querés tocar.",
  },
  {
    name: "Bajo",
    level: "Cualquier nivel",
    levelTag: "Cualquier nivel",
    description: "Groove, precisión y oído. Entender qué hace el bajo dentro de una banda.",
  },
  {
    name: "Ukelele",
    level: "Cualquier nivel",
    levelTag: "Cualquier nivel",
    description: "El instrumento más amable para empezar. Acordes, ritmo y canciones desde la primera clase.",
  },
  {
    name: "Producción musical",
    level: "Cualquier nivel",
    levelTag: "Cualquier nivel",
    description: "Grabar, mezclar y terminar tus canciones. Para quien ya hace música y quiere que suene mejor.",
  },
  {
    name: "Estímulo musical",
    level: "Niños",
    levelTag: "Niños",
    description: "Juego, ritmo y canto para que los más pequeños descubran la música antes de escoger un instrumento.",
    isNew: true,
  },
];

const levelColor: Record<string, string> = {
  Principiantes: "text-[#C20768]",
  "Cualquier nivel": "text-[#8E0A52]",
  Niños: "text-[#8E0A52]",
};

export default function Services() {
  return (
    <section id="clases" className="py-24 px-6 bg-[#F3ECE4]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-[#1B1518] leading-tight tracking-tight">
            Escogé lo que querés aprender.
          </h2>
          <p className="text-[#1B1518]/75 text-base leading-relaxed self-end">
            Vos escogés el instrumento y el nivel.<br />Rob arma el plan con vos.
          </p>
        </div>

        {/* Pentagrama top */}
        <div className="mb-10 h-[18px]">
          <Pentagrama />
        </div>

        {/* List */}
        <div>
          {services.map((service, i) => (
            <div
              key={service.name}
              className={`grid md:grid-cols-[220px_1fr_auto] gap-4 md:gap-8 items-start py-7 ${
                i < services.length - 1 ? "border-b border-[#1B1518]/18" : ""
              }`}
            >
              {/* Name + level + sticker */}
              <div>
                <h3 className="font-heading text-3xl font-bold text-[#1B1518] leading-tight">
                  {service.name}
                </h3>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <span className={`text-sm font-medium ${levelColor[service.level]}`}>
                    {service.level}
                  </span>
                  {service.isNew && (
                    <StickerNuevo className="h-[32px] w-auto inline-block" />
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-[#1B1518]/75 text-base leading-relaxed pt-1">
                {service.description}
              </p>

              {/* CTA */}
              <a
                href="#agenda"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C20768] hover:text-[#8E0A52] transition-colors pt-1 whitespace-nowrap"
              >
                Agendar
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Pentagrama bottom */}
        <div className="mt-10 h-[18px]">
          <Pentagrama />
        </div>

      </div>
    </section>
  );
}
