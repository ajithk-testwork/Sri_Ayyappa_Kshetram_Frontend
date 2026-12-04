
import {
  Landmark,
  Building2,
  Sparkles,
  Flower2,
  ArrowRight,
} from "lucide-react";
import type { PageRoute } from "../../data/templeData";

interface SacredArchitectureSectionProps {
  onNavigate: (page: PageRoute) => void;
}

const architecturalFeatures = [
  {
    number: "01",
    title: "Ayyappan Srikovil",
    description:
      "The sacred sanctum of Lord Ayyappa, constructed in traditional black stone.",
    icon: Landmark,
  },
  {
    number: "02",
    title: "Ganapathy & Bhagavathy Srikovil",
    description:
      "Dedicated sacred shrines for the Upadeiva Moorthys of the temple.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Namaskara Mandapam",
    description:
      "A traditional space for prayer, worship and devotional observances.",
    icon: Building2,
  },
  {
    number: "04",
    title: "Balikalpura & Chutramabalam",
    description:
      "Traditional temple structures forming part of the sacred architectural layout.",
    icon: Flower2,
  },
];

export function SacredArchitectureSection({
  onNavigate,
}: SacredArchitectureSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#E6DCC8] py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        {/* Image area */}
        <div className="relative">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border border-[#C99A36]/60 md:-left-6 md:-top-6" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#292521] shadow-2xl">
            <img
              src="/images/temple-architecture.jpg"
              alt="Traditional architecture of Sri Ayyappan Temple"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#39080D]/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B949]">
                Sacred Heritage
              </span>
              <h3 className="mt-2 font-serif text-2xl font-bold text-white md:text-3xl">
                Inspired by Traditional Kerala Temple Architecture
              </h3>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-3 rounded-2xl border border-[#C99A36]/50 bg-[#681018] px-6 py-5 text-center shadow-xl md:-right-6">
            <p className="font-serif text-3xl font-bold text-[#E9B949]">
              1991
            </p>
            <p className="mt-1 text-xs uppercase tracking-wider text-[#F8F3E9]">
              Sacred Beginning
            </p>
          </div>
        </div>

        {/* Content area */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/50 bg-[#C99A36]/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#681018]">
            <Landmark size={15} />
            Temple Architecture
          </span>

          <h2 className="mt-6 font-serif text-3xl font-bold leading-tight text-[#39080D] md:text-5xl">
            A Sacred Space Rooted in Tradition
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#665D52] md:text-base">
            Following the Devaprasannam conducted by Sri Mohandas Panickar,
            the temple's sacred structures were developed with traditional
            architectural planning by Sri Unnikrishnan Namboothiri and
            construction by Sri Shajikumar.
          </p>

          <div className="mt-9 space-y-6">
            {architecturalFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.number} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C99A36]/50 bg-[#681018] text-[#E9B949]">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-[#C99A36]">
                        {feature.number}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#39080D]">
                        {feature.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-[#665D52]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate("temple-history")}
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#681018] px-7 py-4 text-sm font-semibold text-[#F8F3E9] transition-all hover:bg-[#39080D] hover:shadow-lg"
          >
            Discover Our Temple History
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
