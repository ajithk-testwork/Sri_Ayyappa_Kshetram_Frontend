
import {
  ArrowRight,
  Landmark,
  Users,
  ShieldCheck,
  HandHeart,
  Phone,
} from "lucide-react";
import type { PageRoute } from "../../data/templeData";

interface AdministrationCTAProps {
  onNavigate: (page: PageRoute) => void;
}

const values = [
  {
    title: "Temple Tradition",
    description: "Preserving established worship practices and traditions.",
    icon: Landmark,
  },
  {
    title: "Devotee Service",
    description: "Supporting devotees and their spiritual needs.",
    icon: HandHeart,
  },
  {
    title: "Responsible Administration",
    description: "Coordinating temple activities and administration.",
    icon: ShieldCheck,
  },
];

export function AdministrationCTA({
  onNavigate,
}: AdministrationCTAProps) {
  return (
    <section className="relative overflow-hidden bg-[#E6DCC8] py-20 md:py-28">
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#C99A36]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/50 bg-[#C99A36]/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#681018]">
              <Users size={15} />
              Temple Administration
            </span>

            <h2 className="mt-6 font-serif text-3xl font-bold leading-tight text-[#39080D] md:text-5xl">
              Guided by Tradition,
              <span className="block text-[#A77A23]">
                United in Devotion
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#665D52] md:text-base">
              The temple administration works towards maintaining the
              sanctity of the temple, coordinating religious activities
              and serving the needs of devotees.
            </p>

            <div className="mt-9 space-y-5">
              {values.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#681018] text-[#E9B949]">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#39080D]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#665D52]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate("administration")}
                className="inline-flex items-center gap-3 rounded-full bg-[#681018] px-7 py-4 text-sm font-semibold text-[#F8F3E9] transition-all hover:bg-[#39080D]"
              >
                Meet the Administration
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("contact-us")}
                className="inline-flex items-center gap-3 rounded-full border border-[#681018]/40 px-7 py-4 text-sm font-semibold text-[#681018] transition-all hover:bg-[#681018] hover:text-white"
              >
                <Phone size={17} />
                Contact Us
              </button>
            </div>
          </div>

          {/* Online image */}
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl border border-[#C99A36]/60" />

            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-[#39080D] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1519817650390-64a93db51149?w=1400&auto=format&fit=crop&q=85"
                alt="Traditional Indian temple architecture"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#39080D]/80 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B949]">
                  Sri Ayyappan Kshetram
                </span>

                <h3 className="mt-2 font-serif text-2xl font-bold text-white md:text-3xl">
                  Service, Faith & Tradition
                </h3>

                <p className="mt-2 text-sm text-white/75">
                  CPWD Quarters, K.K. Nagar, Chennai
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
