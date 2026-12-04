
import {
  CalendarDays,
  HandHeart,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

import { PageRoute } from "../../data/templeData";

interface QuickActionCardsProps {
  onNavigate: (page: PageRoute) => void;
}

const actions = [
  {
    id: "booking",
    title: "Book a Pooja",
    description: "Offer your prayers and seek divine blessings.",
    button: "Book Now",
    route: "online-booking" as PageRoute,
    icon: CalendarDays,
    style: "dark",
  },
  {
    id: "donation",
    title: "Make a Donation",
    description: "Contribute towards temple activities and services.",
    button: "Donate Now",
    route: "donations" as PageRoute,
    icon: HandHeart,
    style: "light",
  },
  {
    id: "timings",
    title: "Temple Timings",
    description: "Plan your visit and experience divine blessings.",
    button: "View Timings",
    route: "temple-timings" as PageRoute,
    icon: Clock3,
    style: "dark",
  },
];

export function QuickActionCards({
  onNavigate,
}: QuickActionCardsProps) {
  return (
    <section className="relative z-20 bg-[#F8F3E9] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-9 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#A47A28]">
            Divine Services
          </span>

          <h2 className="mt-3 font-['Cinzel'] text-2xl font-bold text-[#681018] sm:text-3xl">
            How May We Serve You?
          </h2>

          <div className="mx-auto mt-4 flex max-w-[130px] items-center gap-3">
            <span className="h-px flex-1 bg-[#C99A36]" />
            <span className="h-2 w-2 rotate-45 bg-[#C99A36]" />
            <span className="h-px flex-1 bg-[#C99A36]" />
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">

          {actions.map((action) => {
            const Icon = action.icon;
            const isDark = action.style === "dark";

            return (
              <button
                key={action.id}
                type="button"
                onClick={() => onNavigate(action.route)}
                className={`group relative flex min-h-[225px] flex-col items-center justify-center overflow-hidden rounded-xl border p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  isDark
                    ? "border-[#8D4A38] bg-[#681018] text-[#F8E5AE]"
                    : "border-[#C99A36]/50 bg-white text-[#681018]"
                }`}
              >

                {/* Decorative Background */}
                <div
                  className={`absolute -right-12 -top-12 h-36 w-36 rounded-full border ${
                    isDark
                      ? "border-[#E9B949]/10"
                      : "border-[#C99A36]/15"
                  }`}
                />

                <div
                  className={`absolute -right-6 -top-6 h-24 w-24 rounded-full border ${
                    isDark
                      ? "border-[#E9B949]/10"
                      : "border-[#C99A36]/15"
                  }`}
                />

                {/* Icon */}
                <div
                  className={`relative mb-5 flex h-16 w-16 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110 ${
                    isDark
                      ? "border-[#E9B949]/50 bg-[#39080D]/60 text-[#E9B949]"
                      : "border-[#C99A36]/50 bg-[#F8F3E9] text-[#681018]"
                  }`}
                >
                  <Icon size={29} strokeWidth={1.7} />
                </div>

                {/* Content */}
                <h3
                  className={`font-['Cinzel'] text-lg font-bold sm:text-xl ${
                    isDark ? "text-[#F8E5AE]" : "text-[#681018]"
                  }`}
                >
                  {action.title}
                </h3>

                <p
                  className={`mt-2 max-w-[270px] text-sm leading-relaxed ${
                    isDark ? "text-[#F8E5AE]/75" : "text-[#756B5E]"
                  }`}
                >
                  {action.description}
                </p>

                {/* Action */}
                <span
                  className={`mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                    isDark ? "text-[#E9B949]" : "text-[#8A5719]"
                  }`}
                >
                  {action.button}
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>

              </button>
            );
          })}

        </div>
      </div>
    </section>
  );
}
