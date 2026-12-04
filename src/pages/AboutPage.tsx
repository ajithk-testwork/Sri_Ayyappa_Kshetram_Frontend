import {
  PageRoute,
  SACRED_STRUCTURES,
  TEMPLE_IMAGES,
} from "../data/templeData";
import { SacredImage } from "../components/SacredImage";

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const FALLBACK_TEMPLE_IMAGE =
  "https://templesinkerala.org/uploads/2024/10/1728456602_82fea7d738898df53001.jpg";

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="flex w-full flex-col">
      {/* 1. ABOUT HERO */}
      <section className="relative isolate flex min-h-[480px] w-full items-center overflow-hidden bg-[#39080D] md:min-h-[560px] lg:min-h-[620px]">
        {/* Background image */}
        <img
          src={TEMPLE_IMAGES.aboutHero || FALLBACK_TEMPLE_IMAGE}
          alt="Traditional Kerala temple architecture"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_TEMPLE_IMAGE;
          }}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center brightness-110"
        />

        {/* Light overall tint */}
        <div className="absolute inset-0 -z-10 bg-[#39080D]/5" />

        {/* Soft left-side gradient for text readability */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#39080D]/65 via-[#39080D]/20 to-transparent" />

        {/* Subtle bottom shadow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#39080D]/20 via-transparent to-transparent" />

        {/* Decorative gold line */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#C99A36] via-[#E9B949] to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 md:py-24 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-12 bg-[#E9B949]" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E9B949] sm:text-sm">
                Est. 1973 • K.K. Nagar, Chennai
              </span>
            </div>

            <h1 className="font-serif text-4xl font-bold uppercase leading-[1.15] tracking-wide text-[#F8F3E9] sm:text-5xl md:text-6xl lg:text-7xl">
              About Sri
              <span className="mt-2 block text-[#E9B949]">
                Ayyappa Kshetram
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#F8F3E9]/90 sm:text-lg md:text-xl">
              A sacred sanctuary of Kerala Tantric and Agamic heritage in the
              heart of Chennai, nurturing devotion, community seva, and timeless
              spiritual traditions for over five decades.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <div className="h-px w-12 bg-[#C99A36]" />

              <span className="font-serif text-lg italic tracking-wide text-[#E9B949]">
                Swamiye Saranam Ayyappa
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SACRED HERITAGE */}
      <section className="w-full bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-margin">
          <div className="grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
            <div className="flex flex-col gap-space-lg lg:col-span-7">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined icon-filled text-[22px] text-secondary">
                  temple_hindu
                </span>

                <span className="font-label-lg uppercase text-secondary">
                  01. Sacred Heritage
                </span>
              </div>

              <h2 className="font-headline-lg text-primary">
                From a Humble Bhajana Madam to a Traditional Kerala Kshetram
              </h2>

              <p className="font-body-md text-on-surface-variant">
                Founded in{" "}
                <strong className="font-bold text-primary">1973</strong> at
                C.P.W.D Quarters, K.K. Nagar, Chennai – 78, Sri Ayyappa Kshetram
                began its spiritual journey as a modest{" "}
                <em className="text-primary">Bhajana Madam</em>. Devotees
                gathered in unison to chant hymns, perform daily prayers, and
                uphold the sacred tenets of Dharma.
              </p>

              <p className="font-body-md text-on-surface-variant">
                Through decades of unwavering devotion and community
                stewardship, the sanctum evolved into a full-fledged traditional
                Kerala-style Ayyappan temple. Every ritual, festival, and daily
                pooja is meticulously conducted in strict adherence to ancient{" "}
                <strong className="font-bold text-primary">
                  Tantric and Agamic traditions
                </strong>
                , preserving the authentic spiritual atmosphere of Sabarimala
                right in Chennai.
              </p>

              {/* Heritage highlights */}
              <div className="grid grid-cols-1 gap-space-md pt-space-sm sm:grid-cols-3">
                <div className="rounded-lg bg-surface-container p-space-md shadow-sm">
                  <div className="font-headline-md tabular-nums text-primary">
                    1973
                  </div>
                  <div className="mt-space-xs font-label-md uppercase text-on-surface-variant">
                    Founded as Bhajana Madam
                  </div>
                </div>

                <div className="rounded-lg bg-surface-container p-space-md shadow-sm">
                  <div className="font-headline-md tabular-nums text-primary">
                    50+ Yrs
                  </div>
                  <div className="mt-space-xs font-label-md uppercase text-on-surface-variant">
                    Continuous Daily Pooja
                  </div>
                </div>

                <div className="rounded-lg bg-surface-container p-space-md shadow-sm">
                  <div className="font-headline-md text-primary">Agamic</div>
                  <div className="mt-space-xs font-label-md uppercase text-on-surface-variant">
                    Kerala Tantric Tradition
                  </div>
                </div>
              </div>
            </div>

            {/* Temple image */}
            <div className="relative lg:col-span-5">
              <div className="relative overflow-hidden rounded-xl bg-surface-container-high shadow-xl">
                <SacredImage
                  src={TEMPLE_IMAGES.aboutCourtyard}
                  alt="Traditional Kerala temple architecture"
                  className="h-[420px] w-full object-cover transition-transform duration-700 hover:scale-105"
                  fallbackTitle="Swamiye Saranam Ayyappa"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/95 via-primary/70 to-transparent p-space-lg">
                  <p className="font-headline-sm text-secondary-fixed">
                    Swamiye Saranam Ayyappa
                  </p>

                  <p className="mt-space-xs font-body-sm text-inverse-on-surface">
                    C.P.W.D Quarters, K.K. Nagar, Chennai – 78
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SACRED DIVIDER */}
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-space-md px-margin py-space-sm">
        <span className="h-px flex-1 bg-surface-variant" />

        <span className="material-symbols-outlined text-[24px] text-secondary">
          flare
        </span>

        <span className="h-px flex-1 bg-surface-variant" />
      </div>

      {/* 3. DEVAPRASANNAM & ARCHITECTURE */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-16 md:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-margin">
          <div className="mb-space-xl max-w-3xl">
            <div className="mb-space-sm flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-[22px] text-secondary">
                architecture
              </span>

              <span className="font-label-lg uppercase text-secondary">
                02. Devaprasannam &amp; Kshetra Nirmanam
              </span>
            </div>

            <h2 className="mb-space-md font-headline-lg text-primary">
              Sacred Architecture Guided by Divine Will
            </h2>

            <p className="font-body-md text-on-surface-variant">
              Following the sacred{" "}
              <strong className="font-bold text-primary">Devaprasannam</strong>,
              the temple complex was consecrated and constructed with eight
              traditional Kerala architectural structures, honoring Vastu
              Shastra and Tantric geometry.
            </p>
          </div>

          {/* Sacred structures */}
          <div className="mb-space-xl grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-4">
            {SACRED_STRUCTURES.map((structure) => (
              <div
                key={structure.num}
                className="rounded-lg bg-surface p-space-lg shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="font-label-md tabular-nums text-secondary">
                  {structure.num}
                </span>

                <h3 className="mt-space-xs font-headline-sm text-primary">
                  {structure.name}
                </h3>

                <p className="mt-space-xs font-body-sm text-on-surface-variant">
                  {structure.longDesc}
                </p>
              </div>
            ))}
          </div>

          {/* Craftsmanship */}
          <div className="flex flex-col items-start justify-between gap-space-lg rounded-xl bg-primary p-space-lg text-on-primary shadow-md md:flex-row md:items-center md:p-space-xl">
            <div>
              <span className="font-label-md uppercase text-secondary-fixed">
                Master Craftsmanship &amp; Guidance
              </span>

              <h3 className="mt-space-xs font-headline-md text-on-primary">
                Architects of the Sacred Edifice
              </h3>
            </div>

            <div className="flex flex-col gap-space-lg sm:flex-row">
              <div className="rounded-lg bg-primary-container px-space-lg py-space-md">
                <div className="font-label-md uppercase text-secondary-fixed-dim">
                  Architectural Expert
                </div>

                <div className="mt-space-xs font-title-lg text-on-primary">
                  Sri. Unnikrishnan Namboothiri
                </div>
              </div>

              <div className="rounded-lg bg-primary-container px-space-lg py-space-md">
                <div className="font-label-md uppercase text-secondary-fixed-dim">
                  Temple Constructor
                </div>

                <div className="mt-space-xs font-title-lg text-on-primary">
                  Sri. Shajikumar
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEVOTIONAL VALUES & COMMUNITY SEVA */}
      <section className="w-full bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-margin">
          <div className="mb-space-xl flex flex-col justify-between gap-space-md md:flex-row md:items-end">
            <div>
              <div className="mb-space-sm flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-[22px] text-secondary">
                  volunteer_activism
                </span>

                <span className="font-label-lg uppercase text-secondary">
                  03. Devotional Values &amp; Seva
                </span>
              </div>

              <h2 className="font-headline-lg text-primary">
                Living the Spirit of Community Seva
              </h2>
            </div>

            <div className="flex max-w-md flex-col items-start gap-space-sm md:items-end">
              <p className="font-body-md text-on-surface-variant">
                Beyond daily worship, the Kshetram serves as a vibrant spiritual
                hub fostering devotion, cultural education, and compassionate
                outreach.
              </p>

              <button
                type="button"
                onClick={() => onNavigate("temple-history")}
                className="inline-flex cursor-pointer items-center gap-1 font-label-lg uppercase text-primary hover:text-secondary"
              >
                <span>View Temple History Timeline</span>

                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          {/* Activity cards */}
          <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col justify-between gap-space-md rounded-xl bg-surface-container p-space-lg shadow-sm transition-all hover:shadow-md">
              <div>
                <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-on-primary">
                  <span className="material-symbols-outlined text-[24px]">
                    music_note
                  </span>
                </div>

                <h3 className="mb-space-sm font-headline-sm text-primary">
                  Bhajanai
                </h3>

                <p className="font-body-sm text-on-surface-variant">
                  Soulful devotional singing sessions honoring the temple's 1973
                  Bhajana Madam roots, uniting devotees in rhythmic praise.
                </p>
              </div>

              <span className="font-label-md uppercase text-secondary">
                Weekly &amp; Festival Evenings
              </span>
            </div>

            <div className="flex flex-col justify-between gap-space-md rounded-xl bg-surface-container p-space-lg shadow-sm transition-all hover:shadow-md">
              <div>
                <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-on-primary">
                  <span className="material-symbols-outlined text-[24px]">
                    self_improvement
                  </span>
                </div>

                <h3 className="mb-space-sm font-headline-sm text-primary">
                  Sahasranama Japam
                </h3>

                <p className="font-body-sm text-on-surface-variant">
                  Collective chanting of the thousand sacred names of Lord
                  Ayyappa, cultivating inner peace, focus, and spiritual
                  harmony.
                </p>
              </div>

              <span className="font-label-md uppercase text-secondary">
                Sacred Chanting
              </span>
            </div>

            <div className="flex flex-col justify-between gap-space-md rounded-xl bg-surface-container p-space-lg shadow-sm transition-all hover:shadow-md">
              <div>
                <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-on-primary">
                  <span className="material-symbols-outlined text-[24px]">
                    menu_book
                  </span>
                </div>

                <h3 className="mb-space-sm font-headline-sm text-primary">
                  Children's Devotional Classes
                </h3>

                <p className="font-body-sm text-on-surface-variant">
                  Nurturing young minds with slokas, moral stories, and
                  traditional values to pass on our rich cultural heritage.
                </p>
              </div>

              <span className="font-label-md uppercase text-secondary">
                Youth &amp; Heritage
              </span>
            </div>

            <div className="flex flex-col justify-between gap-space-md rounded-xl bg-surface-container p-space-lg shadow-sm transition-all hover:shadow-md">
              <div>
                <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-on-primary">
                  <span className="material-symbols-outlined text-[24px]">
                    diversity_1
                  </span>
                </div>

                <h3 className="mb-space-sm font-headline-sm text-primary">
                  Social Welfare Activities
                </h3>

                <p className="font-body-sm text-on-surface-variant">
                  Annadanam, medical aid, and community support initiatives
                  embodying the Dharma of selfless service to humanity.
                </p>
              </div>

              <span className="font-label-md uppercase text-secondary">
                Community Outreach
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
