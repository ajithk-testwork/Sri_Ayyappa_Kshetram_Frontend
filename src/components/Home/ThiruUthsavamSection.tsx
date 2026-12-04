
import {
  CalendarDays,
  Drum,
  Flame,
  Flower2,
  Utensils,
  Music,
  Sparkles,
} from "lucide-react";

const festivalImages = [
  {
    src: "https://img-mm.manoramaonline.com/content/dam/mm/mo/district-news/kozhikode/images/2023/1/12/chingapuram-kongannur-bhagavathi-temple-festiva.jpg?h=583&w=1120",
    alt: "Traditional Kerala temple festival procession",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://media.newindianexpress.com/newindianexpress%2F2025-04-02%2Fkdfui4p5%2FKOCAPR121061013.JPG?rect=0%2C36%2C1575%2C886",
    alt: "Traditional Kerala chenda melam performance",
    className: "",
  },
  {
    src: "https://templesofkerala.org/kozhikode/images/kayannabhagavathitemple/3.webp",
    alt: "Traditional temple festival celebration",
    className: "",
  },
];

const festivalHighlights = [
  {
    title: "Udayasthamana Pooja",
    description: "A special day-long devotional worship.",
    icon: Flame,
  },
  {
    title: "Thirukodiyetram",
    description: "The ceremonial festival flag hoisting.",
    icon: FlagIcon,
  },
  {
    title: "Uthsavabali",
    description: "A traditional ritual observed during the festival.",
    icon: Flower2,
  },
  {
    title: "Pallivetta",
    description: "A sacred ceremonial festival observance.",
    icon: Sparkles,
  },
  {
    title: "Pallikuruppu",
    description: "A traditional part of the Uthsavam celebrations.",
    icon: CalendarDays,
  },
  {
    title: "Aarattu",
    description: "The sacred concluding ritual of the festival.",
    icon: Flame,
  },
  {
    title: "Annadhanam",
    description: "Food served to devotees throughout the celebrations.",
    icon: Utensils,
  },
  {
    title: "Cultural Programmes",
    description: "Devotional and cultural programmes during the festival.",
    icon: Music,
  },
];

export function ThiruUthsavamSection() {
  return (
    <section className="relative overflow-hidden bg-[#39080D] py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/40 bg-[#C99A36]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B949]">
            <Sparkles size={14} />
            Annual Temple Festival
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#F8F3E9] md:text-5xl">
            Thiru Uthsavam
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#E6DCC8]/75 md:text-base">
            A seven-day celebration of devotion, sacred rituals,
            traditional worship, Annadhanam and cultural programmes
            at Sri Ayyappan Kshetram.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C99A36]" />
        </div>

        {/* Online image gallery */}
        <div className="grid auto-rows-[190px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[230px] md:grid-cols-3">
          {festivalImages.map((image) => (
            <div
              key={image.src}
              className={`group relative overflow-hidden rounded-2xl border border-[#C99A36]/25 ${image.className}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#39080D]/65 via-transparent to-transparent" />
            </div>
          ))}
        </div>

        {/* Festival details */}
        <div className="mt-16">
          <div className="mb-9 text-center">
            <h3 className="font-serif text-2xl font-bold text-[#F8F3E9] md:text-3xl">
              Seven Days of Divine Celebration
            </h3>
            <p className="mt-3 text-sm text-[#E6DCC8]/65">
              Sacred rituals and celebrations throughout the Uthsavam.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {festivalHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#C99A36]/20 bg-[#4A1015] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E9B949]/60 hover:bg-[#531319]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C99A36]/10 text-[#E9B949] transition-colors group-hover:bg-[#C99A36] group-hover:text-[#39080D]">
                      <Icon size={21} />
                    </div>

                    <span className="font-serif text-2xl font-bold text-white/10">
                      0{index + 1}
                    </span>
                  </div>

                  <h4 className="mt-5 font-serif text-lg font-bold text-[#F8F3E9]">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-[#E6DCC8]/65">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom highlight */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#C99A36]/30 bg-[#C99A36]/10 p-7 text-center md:flex-row md:px-10 md:text-left">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B949]">
              Celebrate Together
            </span>

            <h3 className="mt-2 font-serif text-xl font-bold text-[#F8F3E9] md:text-2xl">
              Seven Days of Faith, Tradition & Devotion
            </h3>
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold text-[#E9B949]">
            <CalendarDays size={20} />
            Annual Thiru Uthsavam
          </div>
        </div>
      </div>
    </section>
  );
}

function FlagIcon() {
  return <Drum size={21} />;
}
