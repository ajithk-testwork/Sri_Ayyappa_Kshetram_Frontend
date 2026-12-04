
import {
  Clock,
  Sunrise,
  Sun,
  Moon,
  MapPin,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import type { PageRoute } from "../../data/templeData";

interface TempleTimingsSectionProps {
  onNavigate: (page: PageRoute) => void;
}

const timingGroups = [
  {
    title: "Morning Darshan",
    time: "5:00 AM – 10:00 AM",
    subtitle: "Morning temple hours",
    icon: Sunrise,
  },
  {
    title: "Afternoon Darshan",
    time: "Confirm Timings",
    subtitle: "Afternoon temple hours",
    icon: Sun,
  },
  {
    title: "Evening Darshan",
    time: "5:00 PM – 8:00 PM",
    subtitle: "Evening temple hours",
    icon: Moon,
  },
];

const poojaSchedule = [
  { name: "Morning Pooja", time: "Confirm Timings" },
  { name: "Ucha Pooja", time: "Confirm Timings" },
  { name: "Deeparadhana", time: "Confirm Timings" },
  { name: "Athazha Pooja", time: "Confirm Timings" },
];

export function TempleTimingsSection({
  onNavigate,
}: TempleTimingsSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#E6DCC8] py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/50 bg-[#C99A36]/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#681018]">
            <Clock size={14} />
            Plan Your Visit
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#39080D] md:text-5xl">
            Temple Timings
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#665D52] md:text-base">
            Join us for daily worship and experience the divine presence
            of Lord Ayyappa.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C99A36]" />
        </div>

        {/* Darshan timings */}
        <div className="grid gap-5 md:grid-cols-3">
          {timingGroups.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#C99A36]/30 bg-[#F8F3E9] p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#681018] text-[#E9B949]">
                  <Icon size={27} />
                </div>

                <h3 className="mt-5 font-serif text-xl font-bold text-[#39080D]">
                  {item.title}
                </h3>

                <p className="mt-3 text-lg font-bold text-[#8A641C]">
                  {item.time}
                </p>

                <p className="mt-2 text-xs text-[#665D52]">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Daily pooja schedule */}
        <div className="mt-12 grid overflow-hidden rounded-3xl border border-[#C99A36]/30 bg-[#F8F3E9] shadow-lg lg:grid-cols-2">
          <div className="relative min-h-[300px] overflow-hidden bg-[#39080D]">
            <img
              src="https://images.unsplash.com/photo-1604608672516-8d1c4b7f8c6a?w=1200&auto=format&fit=crop&q=85"
              alt="Traditional devotional prayer"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#39080D] via-[#39080D]/40 to-transparent" />

            <div className="absolute bottom-8 left-8 right-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B949]">
                Daily Worship
              </span>

              <h3 className="mt-3 font-serif text-3xl font-bold text-white">
                Traditional Pooja Schedule
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-[#F8F3E9]/75">
                Daily poojas are performed by the temple Namboothiri
                following Sabarimala traditions.
              </p>
            </div>
          </div>

          <div className="p-7 md:p-10">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#681018] text-[#E9B949]">
                <CalendarDays size={21} />
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[#39080D]">
                  Daily Pooja Details
                </h3>
                <p className="mt-1 text-xs text-[#8A641C]">
                  Temple worship schedule
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#C99A36]/25">
              {poojaSchedule.map((pooja) => (
                <div
                  key={pooja.name}
                  className="flex items-center justify-between gap-4 py-5"
                >
                  <span className="text-sm font-semibold text-[#39080D]">
                    {pooja.name}
                  </span>

                  <span className="text-right text-sm font-medium text-[#8A641C]">
                    {pooja.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-[#E6DCC8]/60 p-4">
              <p className="text-xs leading-6 text-[#665D52]">
                Timings may vary on festival days and special occasions.
                Please confirm with the temple before visiting.
              </p>
            </div>
          </div>
        </div>

        {/* Location CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#681018] p-7 md:flex-row md:px-10">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C99A36]/15 text-[#E9B949]">
              <MapPin size={23} />
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-[#F8F3E9]">
                Visit Sri Ayyappan Kshetram
              </h3>
              <p className="mt-1 text-sm text-[#E6DCC8]/75">
                CPWD Quarters, K.K. Nagar, Chennai
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("contact-us")}
            className="inline-flex items-center gap-3 rounded-full bg-[#C99A36] px-7 py-4 text-sm font-bold text-[#39080D] transition-all hover:bg-[#E9B949]"
          >
            Contact Temple
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
