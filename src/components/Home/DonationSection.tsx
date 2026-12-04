
import {
  ArrowRight,
  Heart,
  HandHeart,
  Utensils,
  Flower2,
  Sparkles,
} from "lucide-react";
import type { PageRoute } from "../../data/templeData";

interface DonationSectionProps {
  onNavigate: (page: PageRoute) => void;
}

const donationPurposes = [
  {
    title: "Temple Development",
    description: "Support the maintenance and development of the temple.",
    icon: Flower2,
  },
  {
    title: "Annadhanam",
    description: "Contribute towards serving food to devotees.",
    icon: Utensils,
  },
  {
    title: "Pooja & Religious Activities",
    description: "Support traditional worship and devotional programmes.",
    icon: Sparkles,
  },
  {
    title: "Community Welfare",
    description: "Help support the temple's social welfare initiatives.",
    icon: HandHeart,
  },
];

export function DonationSection({ onNavigate }: DonationSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#39080D] py-20 md:py-28">
      {/* Online background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1604608672516-8d1c4b7f8c6a?w=1800&auto=format&fit=crop&q=85"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#39080D] via-[#39080D]/95 to-[#39080D]/80" />
      </div>

      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#C99A36]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C99A36]/50 bg-[#C99A36]/10 text-[#E9B949]">
            <Heart size={30} />
          </div>

          <span className="mt-6 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B949]">
            Your Contribution Matters
          </span>

          <h2 className="mt-4 font-serif text-3xl font-bold text-[#F8F3E9] md:text-5xl">
            Be a Part of Our Divine Journey
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#E6DCC8]/75 md:text-base">
            Your generous contributions help support temple activities,
            traditional worship, Annadhanam and community welfare.
            Every offering is an expression of devotion.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C99A36]" />
        </div>

        {/* Donation purposes */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {donationPurposes.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#C99A36]/25 bg-white/[0.06] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E9B949]/70 hover:bg-white/[0.1]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C99A36]/15 text-[#E9B949]">
                  <Icon size={23} />
                </div>

                <span className="mt-5 block text-xs font-bold text-[#E9B949]">
                  0{index + 1}
                </span>

                <h3 className="mt-2 font-serif text-lg font-bold text-[#F8F3E9]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#E6DCC8]/65">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#C99A36]/40 bg-[#681018]/80 p-7 md:flex-row md:px-10">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl font-bold text-[#F8F3E9]">
              Offer Your Seva
            </h3>

            <p className="mt-2 text-sm text-[#E6DCC8]/70">
              Join hands in supporting our temple and its devotional activities.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("donations")}
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#C99A36] px-8 py-4 text-sm font-bold text-[#39080D] transition-all hover:bg-[#E9B949] hover:shadow-lg"
          >
            Make a Donation
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
