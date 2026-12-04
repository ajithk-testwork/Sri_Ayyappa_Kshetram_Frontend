
import {
  ArrowRight,
  CalendarDays,
  Landmark,
  Flower2,
  ShieldCheck,
} from "lucide-react";

import { PageRoute } from "../../data/templeData";

interface AboutSectionProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section className="bg-[#F8F3E9] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Image Side */}
        <div className="relative mx-auto w-full max-w-xl">

          <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-[#C99A36]/50" />

          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <img
              src="/images/temple-about.jpg"
              alt="Sri Ayyappa Kshetram temple architecture"
              className="h-[380px] w-full object-cover sm:h-[480px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#39080D]/75 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-['Cinzel'] text-2xl font-bold text-[#F8E5AE]">
                A Legacy of Devotion
              </p>
              <p className="mt-2 text-sm text-white/85">
                Preserving sacred traditions since 1973
              </p>
            </div>
          </div>

          {/* Since Badge */}
          <div className="absolute -bottom-7 -right-3 flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[#F8F3E9] bg-[#681018] text-center shadow-xl sm:-right-7 sm:h-32 sm:w-32">
            <span className="font-['Cinzel'] text-3xl font-bold text-[#E9B949]">
              53+
            </span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#F8E5AE]">
              Years of Faith
            </span>
          </div>
        </div>

        {/* Content Side */}
        <div className="pt-8 lg:pt-0">

          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#A47A28]">
            <Flower2 size={16} />
            Our Sacred Heritage
          </span>

          <h2 className="mt-5 font-['Cinzel'] text-3xl font-bold leading-tight text-[#681018] sm:text-4xl lg:text-[42px]">
            About Sri Ayyappa Kshetram
          </h2>

          <div className="my-6 flex max-w-[130px] items-center gap-3">
            <span className="h-px flex-1 bg-[#C99A36]" />
            <span className="h-2 w-2 rotate-45 bg-[#C99A36]" />
            <span className="h-px flex-1 bg-[#C99A36]" />
          </div>

          <p className="text-base leading-8 text-[#62574C]">
            Sri Ayyappa Kshetram traces its sacred beginnings to
            2nd September 1973, when Sri Gopalan Kutty Guruswamy,
            Sri Kuttan Guruswamy and other Godly Saints established
            a Bhajana Madam within the CPWD Quarters premises,
            K.K. Nagar, Chennai.
          </p>

          <p className="mt-5 text-base leading-8 text-[#62574C]">
            Under the divine guidance of Kanchi Maha Periyava,
            Jagathguru Shree Chandrashekarendra Saraswathy Swamigal,
            the Panchaloka Vigraha of Lord Ayyappan was consecrated
            in 1991 during the Tamil month of Vaikasi under the
            auspicious Uthram Nakshatram.
          </p>

          {/* Highlights */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div className="flex items-start gap-3 rounded-lg border border-[#C99A36]/30 bg-white p-4">
              <CalendarDays className="mt-1 shrink-0 text-[#A47A28]" size={23} />
              <div>
                <h3 className="font-['Cinzel'] font-bold text-[#681018]">
                  Established 1973
                </h3>
                <p className="mt-1 text-sm text-[#756B5E]">
                  A sacred journey of devotion.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-[#C99A36]/30 bg-white p-4">
              <Landmark className="mt-1 shrink-0 text-[#A47A28]" size={23} />
              <div>
                <h3 className="font-['Cinzel'] font-bold text-[#681018]">
                  Prathishta 1991
                </h3>
                <p className="mt-1 text-sm text-[#756B5E]">
                  Panchaloka Vigraha of Lord Ayyappan.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-[#C99A36]/30 bg-white p-4 sm:col-span-2">
              <ShieldCheck className="mt-1 shrink-0 text-[#A47A28]" size={23} />
              <div>
                <h3 className="font-['Cinzel'] font-bold text-[#681018]">
                  Traditional Kerala Rituals
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#756B5E]">
                  Daily Poojas are performed by the temple Namboothiri,
                  following traditional procedures and customs observed
                  at Sri Sabarimala Ayyappan Temple, Kerala.
                </p>
              </div>
            </div>

          </div>

          {/* CTA */}
          <button
            type="button"
            onClick={() => onNavigate("temple-history")}
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#681018] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#F8E5AE] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#39080D]"
          >
            Explore Temple History
            <ArrowRight size={18} />
          </button>

        </div>
      </div>
    </section>
  );
}
