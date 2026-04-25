// src/components/sections/Contact.tsx
import { IconSpotify,
  IconYouTube,
  IconInstagram, IconTikTok, IconAppleMusic, IconSoundCloud, IconWhatsApp, IconArrowRight, IconPlus,
} from "@/components/icons/Icons";

const platforms = [
  { name: "Spotify", href: "https://open.spotify.com/intl-es/artist/6JyOpQFIKo9zWJOs1e7mwm", icon: <IconSpotify /> },
  { name: "YouTube", href: "https://youtube.com/@robhs", icon: <IconYouTube /> },
  { name: "Instagram", href: "https://instagram.com/_robhs_", icon: <IconInstagram /> },
  { name: "TikTok", href: "https://tiktok.com/@_robhs", icon: <IconTikTok /> },
  { name: "Apple Music", href: "https://music.apple.com/cr/artist/robhs/1467132225", icon: <IconAppleMusic /> },
  { name: "SoundCloud", href: "https://on.soundcloud.com/ZFaYUvkDA7IUeWjFXf", icon: <IconSoundCloud /> },
];

const faqs = [
  {
    q: "¿Las clases son presenciales o virtuales?",
    a: "Robhs ofrece ambas modalidades. Podés elegir la que mejor se adapte a tu disponibilidad al momento de agendar.",
  },
  {
    q: "¿Necesito tener instrumento propio?",
    a: "Sí. Para guitarra, bajo y piano se recomienda tener acceso al instrumento para practicar entre clases.",
  },
  {
    q: "¿Desde qué edad se puede tomar clases?",
    a: "No hay restricción de edad. Lo importante es el nivel: guitarra, bajo y producción requieren base previa; piano está pensado para quienes empiezan desde cero.",
  },
  {
    q: "¿Cuánto dura cada clase?",
    a: "La duración se coordina directamente al agendar según disponibilidad.",
  },
];

export default function Contact() {
  return (
    <>
      {/* Artista + Agenda */}
      <section id="artista" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

          {/* Panel artista */}
          <div className="bg-white/3 border border-white/7 rounded-2xl p-7 space-y-5">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-purple-300 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full">
                Perfil artístico
              </span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Conoce a Robhs.<br /> Un artista con presencia activa.
              </h2>
            </div>
            <p className="text-white/55 text-sm leading-relaxed">
              Robhs es artista nacional con presencia activa en plataformas de
              streaming. Esa experiencia real es parte de lo que trae a cada
              clase: no solo técnica, sino criterio, proceso y perspectiva de
              alguien que trabaja en música todos los días.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {platforms.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white border border-white/10 hover:border-purple-500/40 px-4 py-2 rounded-full transition-all"
                >
                  {p.icon}
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          {/* Panel agenda */}
          <div id="agenda" className="bg-white/3 border border-white/7 rounded-2xl p-7 space-y-5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-purple-300 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full">
                Reserva
              </span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Agendá una clase.
              </h2>
              <p className="text-white/55 text-sm leading-relaxed">
                Elegís el instrumento, la modalidad y el horario directamente
                desde Calendly. Sin formularios largos ni esperas.
              </p>
            </div>
            <div className="space-y-3 pt-2">
              <a
                href="https://calendly.com/rherrera1609"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3.5 rounded-full transition-colors"
              >
                Ver disponibilidad
                <IconArrowRight />
              </a>
              <a
                href="https://wa.me/50683122769?text=Hola%2C%20estoy%20interesado%20en%20agendar%20una%20clase"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-white/5 hover:bg-white/10 text-white font-medium px-6 py-3.5 rounded-full border border-white/10 transition-colors"
              >
                <IconWhatsApp />
                Escribir por WhatsApp
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section id="preguntas" className="pb-24 px-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-purple-300 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full">
              Preguntas frecuentes
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Lo que la gente pregunta antes de agendar.
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group bg-white/3 border border-white/7 rounded-2xl px-6 py-4 cursor-pointer"
              >
                <summary className="font-semibold text-sm list-none flex justify-between items-center gap-4">
                  {faq.q}
                  <IconPlus className="shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm text-white/55 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}