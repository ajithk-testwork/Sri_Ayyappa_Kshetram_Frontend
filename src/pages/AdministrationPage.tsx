import { PageRoute, TEMPLE_IMAGES } from '../data/templeData';
import { SacredImage } from '../components/SacredImage';

interface AdministrationPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AdministrationPage({ onNavigate }: AdministrationPageProps) {
  return (
    <div className="flex mt-40 flex-col w-full">
      {/* Hero */}
      <section className="relative w-full -mt-16 pt-28 pb-20 bg-primary text-on-primary overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url('${TEMPLE_IMAGES.adminHero}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="relative max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="font-label-md uppercase text-secondary-fixed tracking-widest">
                  Sri Ayyappa Kshetram • Est. 1973
                </span>
              </div>
              <h1 className="font-display-lg text-on-primary">Governance &amp; Tradition</h1>
              <p className="font-headline-sm text-secondary-fixed-dim">
                Temple Administration &amp; Sacred Stewardship
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-primary-container/90 backdrop-blur-md p-space-lg rounded-xl shadow-xl flex items-center gap-space-md">
                <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined icon-filled text-[24px]">
                    account_balance
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md uppercase text-secondary-fixed">
                    K.K. Nagar, Chennai
                  </span>
                  <span className="font-title-md text-on-primary tabular-nums">
                    50+ Years of Service
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 Institutional Trust */}
      <section className="w-full py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-space-lg">
              <div className="flex items-center gap-space-md">
                <span className="font-label-lg uppercase text-secondary">
                  01. Institutional Trust
                </span>
                <svg
                  className="w-16 h-3 text-secondary"
                  fill="none"
                  viewBox="0 0 64 12"
                  aria-hidden="true"
                >
                  <line stroke="currentColor" strokeWidth="1" x1="0" x2="24" y1="6" y2="6" />
                  <circle cx="32" cy="6" fill="currentColor" r="3" />
                  <line stroke="currentColor" strokeWidth="1" x1="40" x2="64" y1="6" y2="6" />
                </svg>
              </div>
              <h2 className="font-headline-lg text-primary">
                Temple Trust &amp; Committee Overview
              </h2>
              <p className="font-body-lg text-on-surface">
                Sri Ayyappa Kshetram is managed by a dedicated temple trust and administrative
                committee committed to preserving authentic Kerala Tantric worship, transparent seva
                administration, and community welfare since 1973.
              </p>
              <p className="font-body-md text-on-surface-variant">
                Guided by timeless Agamic principles and accountable civic stewardship, the committee
                oversees daily pooja schedules, annual Mandala-Makaravilakku observances, Annadanam
                offerings, and the long-term preservation of the Kshetram's sacred architecture in
                C.P.W.D Quarters, K.K. Nagar.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md pt-space-sm">
                <div className="bg-surface-container p-space-md rounded-xl shadow-sm">
                  <span className="font-headline-md text-primary block tabular-nums">1973</span>
                  <span className="font-label-md uppercase text-on-surface-variant">
                    Year Established
                  </span>
                </div>
                <div className="bg-surface-container p-space-md rounded-xl shadow-sm">
                  <span className="font-headline-md text-primary block tabular-nums">100%</span>
                  <span className="font-label-md uppercase text-on-surface-variant">
                    Transparent Seva
                  </span>
                </div>
                <div className="bg-surface-container p-space-md rounded-xl shadow-sm">
                  <span className="font-headline-md text-primary block">Daily</span>
                  <span className="font-label-md uppercase text-on-surface-variant">
                    Annadanam &amp; Pooja
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-xl overflow-hidden shadow-xl bg-surface-container-high">
                <SacredImage
                  src={TEMPLE_IMAGES.adminNilavilakku}
                  alt="Traditional brass temple lamp nilavilakku lit in front of sanctum"
                  className="w-full h-96 object-cover"
                  fallbackTitle="Temple Trust"
                />
              </div>
              <div className="bg-tertiary text-on-tertiary p-space-lg rounded-xl shadow-xl -mt-12 mx-space-lg relative z-10">
                <p className="font-body-sm text-tertiary-fixed">
                  Every offering, festival, and infrastructure initiative is administered with
                  reverence to Dharma and full accountability to the devotee community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Core Mandate — 4 Pillars of Governance */}
      <section className="w-full py-space-xl bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-lg uppercase text-secondary">02. Core Mandate</span>
              <h2 className="font-headline-lg text-primary">Key Pillars of Governance</h2>
            </div>
            <p className="font-body-md text-on-surface-variant max-w-md">
              Four foundational commitments that anchor the spiritual, financial, and civic life of
              Sri Ayyappa Kshetram.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            <article className="bg-surface p-space-xl rounded-xl shadow-md hover:shadow-xl transition-shadow flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined icon-filled text-[24px]">
                    temple_hindu
                  </span>
                </div>
                <span className="font-label-md uppercase text-secondary">Pillar 01</span>
              </div>
              <h3 className="font-headline-sm text-primary">Tantric &amp; Agamic Adherence</h3>
              <p className="font-body-md text-on-surface-variant">
                Upholding authentic Kerala Tantric rituals, daily Usha Pooja, Uchikala Pooja,
                Athazha Pooja, and seasonal homams in strict accordance with Sabarimala and Agamic
                traditions.
              </p>
            </article>

            <article className="bg-surface p-space-xl rounded-xl shadow-md hover:shadow-xl transition-shadow flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined icon-filled text-[24px]">
                    volunteer_activism
                  </span>
                </div>
                <span className="font-label-md uppercase text-secondary">Pillar 02</span>
              </div>
              <h3 className="font-headline-sm text-primary">Transparent Seva &amp; Annadhanam</h3>
              <p className="font-body-md text-on-surface-variant">
                Ensuring clear receipting, audited accounting, and dignified distribution of sacred
                prasadam and daily Annadanam meals for visiting devotees and pilgrims.
              </p>
            </article>

            <article className="bg-surface p-space-xl rounded-xl shadow-md hover:shadow-xl transition-shadow flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-tertiary text-on-tertiary flex items-center justify-center">
                  <span className="material-symbols-outlined icon-filled text-[24px]">
                    architecture
                  </span>
                </div>
                <span className="font-label-md uppercase text-secondary">Pillar 03</span>
              </div>
              <h3 className="font-headline-sm text-primary">Heritage &amp; Kshetra Maintenance</h3>
              <p className="font-body-md text-on-surface-variant">
                Preserving the sanctum sanctorum, Nalukettu courtyard, granite stonework, and
                traditional wood carvings so the Kshetram remains serene and structurally sound for
                generations.
              </p>
            </article>

            <article className="bg-surface p-space-xl rounded-xl shadow-md hover:shadow-xl transition-shadow flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-primary-container text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined icon-filled text-[24px]">
                    diversity_3
                  </span>
                </div>
                <span className="font-label-md uppercase text-secondary">Pillar 04</span>
              </div>
              <h3 className="font-headline-sm text-primary">Community &amp; Devotee Welfare</h3>
              <p className="font-body-md text-on-surface-variant">
                Supporting spiritual education, bhajan sabhas, elder care, and accessible darshan
                facilities for families, senior citizens, and Ayyappa devotees across Chennai.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 03 Sacred Craftsmanship */}
      <section className="w-full py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-stretch">
            <div className="lg:col-span-5 bg-primary text-on-primary p-space-xl rounded-xl shadow-xl flex flex-col justify-between gap-space-lg">
              <div className="flex flex-col gap-space-md">
                <span className="font-label-lg uppercase text-secondary-fixed">
                  03. Sacred Craftsmanship
                </span>
                <h2 className="font-headline-lg text-on-primary">
                  Architectural &amp; Spiritual Stewardship
                </h2>
                <p className="font-body-md text-inverse-on-surface">
                  The enduring sanctity and traditional Kerala proportions of Sri Ayyappa Kshetram
                  stand as a testament to dedicated Vasthu and temple construction masters who shaped
                  its sacred spaces.
                </p>
              </div>
              <div className="pt-space-md flex flex-col sm:flex-row gap-space-md">
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="inline-flex items-center justify-center gap-space-sm bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors font-label-lg uppercase px-space-lg py-3 rounded-lg shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">mail</span>
                  <span>Contact Temple Office</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-space-lg">
              <div className="bg-surface-container p-space-xl rounded-xl shadow-md flex flex-col justify-between gap-space-md">
                <div className="flex flex-col gap-space-sm">
                  <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      compass_calibration
                    </span>
                  </div>
                  <span className="font-label-md uppercase text-secondary">Architectural Expert</span>
                  <h3 className="font-headline-sm text-primary">Sri. Unnikrishnan Namboothiri</h3>
                  <p className="font-body-md text-on-surface-variant">
                    Guided the Kshetram's authentic Kerala Vasthu Shastra alignment, sanctum
                    proportions, and traditional temple architecture in harmony with Agamic
                    principles.
                  </p>
                </div>
                <div className="flex items-center gap-space-xs text-secondary font-label-md uppercase">
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                  <span>Vasthu &amp; Agamic Design</span>
                </div>
              </div>

              <div className="bg-surface-container p-space-xl rounded-xl shadow-md flex flex-col justify-between gap-space-md">
                <div className="flex flex-col gap-space-sm">
                  <div className="w-12 h-12 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">foundation</span>
                  </div>
                  <span className="font-label-md uppercase text-secondary">Temple Constructor</span>
                  <h3 className="font-headline-sm text-primary">Sri. Shajikumar</h3>
                  <p className="font-body-md text-on-surface-variant">
                    Executed the structural craftsmanship, stonework, and sacred precincts of the
                    temple, translating traditional Kerala temple design into lasting reality.
                  </p>
                </div>
                <div className="flex items-center gap-space-xs text-secondary font-label-md uppercase">
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                  <span>Sacred Construction</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
