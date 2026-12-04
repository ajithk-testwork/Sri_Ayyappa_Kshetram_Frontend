
import { Sparkles, Landmark, HandHeart, Flower2 } from "lucide-react";
import { PageRoute, TEMPLE_IMAGES } from "../../data/templeData";

interface HeroSectionProps {
  onNavigate: (page: PageRoute) => void;
}

const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  return (
    <section className="relative isolate flex min-h-[620px] w-full items-center justify-center overflow-hidden bg-[#39080D] px-5 py-20 sm:min-h-[680px] lg:min-h-[700px]">

      {/* Background Temple Image */}
      <div
        className="absolute inset-0 z-[-2] scale-[1.03] bg-cover bg-center"
        style={{
          backgroundImage: `url("${TEMPLE_IMAGES.homeHero}")`,
        }}
        aria-hidden="true"
      />

      {/* Premium Maroon Overlay */}
      <div
        className="absolute inset-0 z-[-1] bg-gradient-to-b from-[#39080D]/55 via-[#681018]/60 to-[#39080D]/85"
        aria-hidden="true"
      />

      {/* Soft Golden Glow */}
      <div
        className="absolute inset-0 z-[-1] bg-[radial-gradient(ellipse_at_center,rgba(201,154,54,0.13),transparent_65%)]"
        aria-hidden="true"
      />

      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E9B949]/70 to-transparent" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">

        {/* Establishment Badge */}
        <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#E9B949]/60 bg-[#39080D]/65 px-5 py-3 shadow-lg backdrop-blur-md sm:px-7">

          <Flower2 className="h-4 w-4 text-[#E9B949]" />

          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F6D98B] sm:text-sm">
            Since 1973
          </span>

          <span className="h-1.5 w-1.5 rounded-full bg-[#E9B949]" />

          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F6D98B] sm:text-sm">
            Swamiye Saranam Ayyappa
          </span>

        </div>

        {/* Main Heading */}
        <h1 className="max-w-5xl font-['Cinzel'] text-4xl font-bold leading-[1.2] tracking-wide text-[#F8E5AE] drop-shadow-[0_3px_12px_rgba(0,0,0,0.5)] sm:text-5xl md:text-6xl lg:text-7xl">
          Sri Ayyappa
          <span className="block mt-2 text-[#F4C65E]">
            Kshetram
          </span>
        </h1>

        {/* Decorative Divider */}
        <div className="my-7 flex w-full max-w-[220px] items-center justify-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E9B949]" />
          <Flower2 className="h-5 w-5 text-[#E9B949]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E9B949]" />
        </div>

        {/* Temple Address */}
        <p className="font-['Lato'] text-base font-semibold tracking-wide text-[#F4C65E] sm:text-xl md:text-2xl">
          C.P.W.D Quarters, K.K. Nagar, Chennai – 78
        </p>

        {/* Tagline */}
        <p className="mt-5 max-w-2xl font-['Lato'] text-base italic leading-relaxed text-[#FFF7E8] sm:text-lg md:text-xl">
          “A Sanctuary of Faith, Tradition and Divine Blessings.”
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex w-full max-w-4xl flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center sm:gap-5">

          {/* Book Pooja */}
          <button
            type="button"
            onClick={() => onNavigate("online-booking")}
            className="group inline-flex min-h-[58px] flex-1 items-center justify-center gap-3 rounded-lg border border-[#E9B949] bg-[#E9B949] px-6 py-4 font-bold uppercase tracking-wider text-[#39080D] shadow-[0_8px_25px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F5D27C] hover:shadow-[0_12px_30px_rgba(233,185,73,0.25)]"
          >
            <Sparkles size={21} />
            <span>Book Pooja</span>
          </button>

          {/* Explore Temple */}
          <button
            type="button"
            onClick={() => onNavigate("about-us")}
            className="group inline-flex min-h-[58px] flex-1 items-center justify-center gap-3 rounded-lg border border-[#E9B949]/80 bg-[#39080D]/60 px-6 py-4 font-bold uppercase tracking-wider text-[#F8E5AE] shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#681018] hover:shadow-xl"
          >
            <Landmark size={21} />
            <span>Explore Our Temple</span>
          </button>

          {/* Donate */}
          <button
            type="button"
            onClick={() => onNavigate("donations")}
            className="group inline-flex min-h-[58px] flex-1 items-center justify-center gap-3 rounded-lg border border-[#F8F3E9] bg-[#F8F3E9] px-6 py-4 font-bold uppercase tracking-wider text-[#681018] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
          >
            <HandHeart size={21} />
            <span>Donate Now</span>
          </button>

        </div>

        {/* Bottom Devotional Text */}
        <div className="mt-12 flex items-center gap-3 text-[#F6D98B]/90">
          <span className="h-px w-8 bg-[#E9B949]/50" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] sm:text-xs">
            Swamiye Saranam Ayyappa
          </span>
          <span className="h-px w-8 bg-[#E9B949]/50" />
        </div>

      </div>

      {/* Bottom Decorative Border */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#E9B949]/60 to-transparent" />

    </section>
  );
};

export default HeroSection;
