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
    <section id="clases" className="bg-[#F3ECE4] px-5 pt-[72px] pb-10 md:px-8 md:pt-28 md:pb-14">
      <div className="mx-auto max-w-[1200px]">

        {/* Header */}
        <div className="mb-7 grid gap-6 md:mb-10 md:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
          <h2 className="max-w-[580px] font-heading text-4xl font-extrabold leading-none tracking-tight text-[#1B1518] md:text-5xl">
            Escogé lo que querés aprender.
          </h2>
          <p className="text-[#1B1518]/75 text-base leading-relaxed self-end">
            Vos escogés el instrumento y el nivel.<br className="hidden md:block" />{" "}Rob arma el plan con vos.
          </p>
        </div>

        {/* Pentagrama top */}
        <Pentagrama className="mb-6 h-7 md:mb-8 md:h-9" />

        {/* List */}
        <div>
          {services.map((service, i) => (
            <div
              key={service.name}
              className={`grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1.5 py-5 md:grid-cols-[30%_minmax(0,1fr)_auto] md:gap-x-8 md:py-7 ${
                i < services.length - 1 ? "border-b border-[#1B1518]/18" : ""
              }`}
            >
              {/* Name + level + sticker */}
              <div className="col-span-2 col-start-1 row-start-1 md:col-span-1">
                <h3 className="font-heading text-[28px] font-bold leading-none text-[#1B1518] md:text-[32px]">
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
              <p className="col-span-2 row-start-2 text-base leading-relaxed text-[#1B1518]/75 md:col-span-1 md:col-start-2 md:row-start-1">
                {service.description}
              </p>

              {/* CTA */}
              <a
                href="#agenda"
                className="col-start-2 row-start-1 inline-flex items-center gap-1.5 self-end whitespace-nowrap text-sm font-semibold text-[#8E0A52] transition-colors hover:text-[#C20768] md:col-start-3 md:self-start md:pt-1"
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
        <Pentagrama className="mt-6 h-7 md:mt-8 md:h-9" />

      </div>
    </section>
  );
}
