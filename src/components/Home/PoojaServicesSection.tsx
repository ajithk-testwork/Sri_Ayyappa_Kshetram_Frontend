
import {
  Flower2,
  Flame,
  HandHeart,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import type { PageRoute } from "../../data/templeData";

interface PoojaServicesSectionProps {
  onNavigate: (page: PageRoute) => void;
  onBookPooja?: (poojaName: string) => void;
}

const poojaServices = [
  {
    title: "Ganapathy Homam",
    subtitle: "For new beginnings",
    description:
      "A sacred homam seeking the blessings of Lord Ganapathy for the removal of obstacles and success.",
    icon: Flame,
  },
  {
    title: "Archana",
    subtitle: "Personal prayers",
    description:
      "Offer your prayers to Lord Ayyappa through traditional archana and seek divine blessings.",
    icon: Flower2,
  },
  {
    title: "Sahasranama Archana",
    subtitle: "A thousand sacred names",
    description:
      "A devotional offering through the chanting of the divine names of the Lord.",
    icon: Sparkles,
  },
  {
    title: "Annadhanam",
    subtitle: "The gift of food",
    description:
      "Participate in the sacred tradition of serving food to devotees and those in need.",
    icon: HandHeart,
  },
];

export function PoojaServicesSection({
  onNavigate,
  onBookPooja,
}: PoojaServicesSectionProps) {
  const handleBooking = (poojaName: string) => {
    if (onBookPooja) {
      onBookPooja(poojaName);
    } else {
      onNavigate("online-booking");
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#39080D] py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/40 bg-[#C99A36]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B949]">
            <Sparkles size={14} />
            Sacred Offerings
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#F8F3E9] md:text-5xl">
            Pooja & Devotional Services
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#E6DCC8]/75 md:text-base">
            Seek the blessings of Lord Ayyappa through traditional worship,
            sacred offerings and acts of devotion.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C99A36]" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {poojaServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group relative flex flex-col rounded-2xl border border-[#C99A36]/25 bg-[#4A1015] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#E9B949]/70 hover:bg-[#531319]"
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl border border-[#C99A36]/40 bg-[#C99A36]/10 text-[#E9B949] transition-colors group-hover:bg-[#C99A36] group-hover:text-[#39080D]">
                  <Icon size={26} strokeWidth={1.6} />
                </div>

                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E9B949]">
                  {service.subtitle}
                </span>

                <h3 className="mt-3 font-serif text-xl font-bold text-[#F8F3E9]">
                  {service.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-[#E6DCC8]/70">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => handleBooking(service.title)}
                  className="mt-7 inline-flex items-center gap-2 border-t border-[#C99A36]/25 pt-5 text-sm font-semibold text-[#E9B949] transition-all hover:gap-3"
                >
                  Book This Pooja
                  <ArrowRight size={16} />
                </button>

                <span className="absolute right-5 top-5 font-serif text-4xl font-bold text-white/[0.04]">
                  0{index + 1}
                </span>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onNavigate("online-booking")}
            className="inline-flex items-center gap-3 rounded-full bg-[#C99A36] px-8 py-4 text-sm font-bold text-[#39080D] transition-all hover:bg-[#E9B949] hover:shadow-lg"
          >
            Explore Online Booking
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
