
import { ArrowRight, CalendarDays, Flag, Sparkles } from "lucide-react";
import type { PageRoute } from "../../data/templeData";

interface KodimaramSectionProps {
  onNavigate: (page: PageRoute) => void;
}

export function KodimaramSection({
  onNavigate,
}: KodimaramSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#292521] py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#681018]/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        {/* Image */}
        <div className="relative">
          <div className="absolute -inset-3 rounded-3xl border border-[#C99A36]/40" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#39080D]">
            <img
              src="/images/temple-kodimaram.jpg"
              alt="Sacred Kodimaram of Sri Ayyappan Temple"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#39080D]/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B949]">
                Sacred Flagstaff
              </span>
              <h3 className="mt-2 font-serif text-3xl font-bold text-white">
                The Divine Kodimaram
              </h3>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-3 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-[#292521] bg-[#C99A36] text-center shadow-xl md:-right-6">
            <Flag size={22} className="text-[#39080D]" />
            <span className="mt-1 text-xs font-bold text-[#39080D]">
              22 JUNE
            </span>
            <span className="text-xs font-bold text-[#39080D]">
              2026
            </span>
          </div>
        </div>

        {/* Content */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/40 bg-[#C99A36]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E9B949]">
            <Sparkles size={14} />
            A Sacred Milestone
          </span>

          <h2 className="mt-6 font-serif text-3xl font-bold leading-tight text-[#F8F3E9] md:text-5xl">
            The Sacred Kodimaram Prathishta
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#E6DCC8]/75 md:text-base">
            An important moment in the temple's spiritual journey, the
            Kodimaram Prathishta was performed on 22 June 2026 by Thanthri
            Brahmashree Kizhakumpatt Vasudevan Namboothiripad.
          </p>

          <div className="mt-9 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C99A36]/40 bg-[#C99A36]/10 text-[#E9B949]">
                <CalendarDays size={22} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F8F3E9]">
                  Consecration Date
                </h3>
                <p className="mt-1 text-sm text-[#E6DCC8]/70">
                  22 June 2026
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C99A36]/40 bg-[#C99A36]/10 text-[#E9B949]">
                <LandmarkIcon />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F8F3E9]">
                  Design & Construction
                </h3>
                <p className="mt-1 text-sm leading-7 text-[#E6DCC8]/70">
                  Designed by Sri Unnikrishnan Namboothiri and constructed
                  by Sri Gopinathan and Sri Shaji.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C99A36]/40 bg-[#C99A36]/10 text-[#E9B949]">
                <Sparkles size={22} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F8F3E9]">
                  Thanthri
                </h3>
                <p className="mt-1 text-sm leading-7 text-[#E6DCC8]/70">
                  Brahmashree Kizhakumpatt Vasudevan Namboothiripad
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("temple-history")}
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#C99A36] px-7 py-4 text-sm font-bold text-[#39080D] transition-all hover:bg-[#E9B949] hover:shadow-lg"
          >
            Explore Temple History
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}

function LandmarkIcon() {
  return <Flag size={22} />;
}
