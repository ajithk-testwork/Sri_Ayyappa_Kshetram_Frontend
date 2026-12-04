import { HISTORY_MILESTONES, TEMPLE_IMAGES } from '../data/templeData';
import { SacredImage } from '../components/SacredImage';

export function TempleHistoryPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative w-full -mt-16 pt-32 pb-20 lg:pt-40 lg:pb-28 bg-primary text-on-primary overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url('${TEMPLE_IMAGES.historyHero}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/40" />
        <div className="relative max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="font-label-md uppercase text-secondary-fixed tracking-widest">
                  Temple History
                </span>
                <span className="text-secondary-fixed-dim">•</span>
                <span className="font-label-md uppercase text-secondary-fixed-dim">
                  Est. 1973 • K.K. Nagar, Chennai
                </span>
              </div>
              <h1 className="font-display-lg text-on-primary">Five Decades of Divine Grace</h1>
              <p className="font-body-lg text-inverse-on-surface max-w-2xl">
                From a humble neighborhood Bhajana Madam in 1973 to a consecrated Kerala-style
                Kshetram, trace the sacred journey of devotion, community seva, and traditional
                Silpa Shastra craftsmanship.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-surface/90 backdrop-blur-md text-on-surface p-space-lg rounded-lg shadow-xl w-full sm:w-auto min-w-0">
                <div className="flex items-center gap-space-md">
                  <div className="w-12 h-12 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined icon-filled">temple_hindu</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-md uppercase text-secondary">Sacred Legacy</span>
                    <span className="font-headline-sm text-primary tabular-nums">1973 – 2026</span>
                    <span className="font-body-sm text-on-surface-variant truncate">
                      53 Years of Ayyappa Seva
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Vertical Timeline */}
      <section className="w-full py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start mb-12 lg:mb-16">
            <div className="lg:col-span-7 flex flex-col gap-space-sm">
              <span className="font-label-lg uppercase text-secondary">Chronicle of Faith</span>
              <h2 className="font-headline-lg text-primary">Sacred Milestones</h2>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-space-sm">
              <p className="font-body-md text-on-surface-variant">
                Every stone, brass lamp, and sanctum proportion at Sri Ayyappa Kshetram reflects
                generations of unwavering devotion by the residents of C.P.W.D Quarters and K.K.
                Nagar.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-secondary-fixed-dim/50" />
            <div className="flex flex-col gap-10 lg:gap-14">
              {HISTORY_MILESTONES.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                const cardClass = item.highlight
                  ? 'bg-tertiary text-on-tertiary shadow-md hover:shadow-xl'
                  : idx % 2 === 0
                  ? 'bg-surface-container-low shadow-sm hover:shadow-md'
                  : 'bg-surface-container shadow-sm hover:shadow-md';

                const cardContent = (
                  <div
                    className={`lg:col-span-5 flex flex-col gap-space-sm p-space-lg rounded-lg transition-shadow ${
                      isLeft ? 'lg:text-right' : ''
                    } ${cardClass}`}
                  >
                    <div
                      className={`flex items-center gap-space-sm ${
                        isLeft ? 'lg:justify-end' : ''
                      }`}
                    >
                      <span
                        className={`px-2.5 py-1 rounded font-label-md tabular-nums ${
                          item.highlight
                            ? 'bg-secondary-container text-on-secondary-container'
                            : 'bg-primary text-on-primary'
                        }`}
                      >
                        {item.year}
                      </span>
                      <span
                        className={`font-label-md uppercase ${
                          item.highlight ? 'text-secondary-fixed' : 'text-secondary'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <h3
                      className={`font-headline-sm ${
                        item.highlight ? 'text-secondary-fixed' : 'text-primary'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`font-body-md ${
                        item.highlight ? 'text-inverse-on-surface' : 'text-on-surface-variant'
                      }`}
                    >
                      {item.longDesc}
                    </p>
                  </div>
                );

                const centerNode = (
                  <div className="hidden lg:flex lg:col-span-2 justify-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
                        idx === 2 || item.highlight
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-primary text-secondary-fixed'
                      }`}
                    >
                      <span className="material-symbols-outlined icon-filled text-[20px]">
                        {item.icon}
                      </span>
                    </div>
                  </div>
                );

                return (
                  <div key={item.title} className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
                    {isLeft ? (
                      <>
                        {cardContent}
                        {centerNode}
                        <div className="lg:col-span-5 hidden lg:block" />
                      </>
                    ) : (
                      <>
                        <div className="lg:col-span-5 hidden lg:block" />
                        {centerNode}
                        {cardContent}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sacred Renewal & Architecture Cards */}
      <section className="w-full py-16 lg:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col gap-space-sm mb-12">
            <span className="font-label-lg uppercase text-secondary">
              Sacred Renewal &amp; Architecture
            </span>
            <h2 className="font-headline-lg text-primary">
              Maha Kumbabhishegam &amp; Nalambala Samarpanam
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">
            <div className="lg:col-span-6 bg-surface rounded-lg overflow-hidden shadow-sm flex flex-col">
              <div className="relative h-64 w-full overflow-hidden">
                <SacredImage
                  src={TEMPLE_IMAGES.historyKumbabhishegam}
                  alt="Maha Kumbabhishegam ceremony at Sri Ayyappa Kshetram"
                  className="w-full h-full object-cover"
                  fallbackTitle="Maha Kumbabhishegam"
                />
                <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded font-label-md tabular-nums">
                  10 July 2016
                </div>
              </div>
              <div className="p-space-lg flex flex-col gap-space-sm flex-1 justify-between">
                <div className="flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-primary">Maha Kumbabhishegam</h3>
                  <p className="font-body-md text-on-surface-variant">
                    On 10 July 2016, the Kshetram witnessed the auspicious Maha Kumbabhishegam.
                    Preceded by days of Vedic homams, Kalasa Poojas, and Tantric rituals led by
                    eminent Thanthris, the ceremony infused renewed spiritual energy into the
                    sanctum sanctorum.
                  </p>
                </div>
                <div className="pt-space-md flex items-center gap-space-sm text-secondary font-label-md uppercase">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                  <span>Vedic Samprokshanam Completed</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-surface rounded-lg overflow-hidden shadow-sm flex flex-col">
              <div className="relative h-64 w-full overflow-hidden">
                <SacredImage
                  src={TEMPLE_IMAGES.historyNalambalam}
                  alt="Traditional Kerala Nalambalam temple courtyard"
                  className="w-full h-full object-cover"
                  fallbackTitle="Nalambala Samarpanam"
                />
                <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded font-label-md tabular-nums">
                  9 November 2019
                </div>
              </div>
              <div className="p-space-lg flex flex-col gap-space-sm flex-1 justify-between">
                <div className="flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-primary">Nalambala Samarpanam</h3>
                  <p className="font-body-md text-on-surface-variant">
                    Dedicated on 9 November 2019, the Nalambalam brought authentic Kerala temple
                    architecture to K.K. Nagar. Designed with classic Nalukettu proportions, the
                    pillared cloister provides devotees a serene, sheltered circumambulation path
                    around Lord Ayyappa.
                  </p>
                </div>
                <div className="pt-space-md flex items-center gap-space-sm text-secondary font-label-md uppercase">
                  <span className="material-symbols-outlined text-[18px]">architecture</span>
                  <span>Traditional Kerala Nalukettu Proportions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kodimaram Prathishta Showcase */}
      <section className="w-full py-16 lg:py-24 bg-tertiary text-on-tertiary relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-margin relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="px-3 py-1 rounded bg-secondary-container text-on-secondary-container font-label-md uppercase tabular-nums">
                  22 June 2026
                </span>
                <span className="font-label-md uppercase text-secondary-fixed">
                  Historic Consecration
                </span>
              </div>
              <h2 className="font-headline-lg text-secondary-fixed">Kodimaram Prathishta</h2>
              <p className="font-body-lg text-inverse-on-surface">
                Marking a crowning chapter in the history of Sri Ayyappa Kshetram, the sacred
                Kodimaram (Dwajasthambam) Prathishta consecration on 22 June 2026 elevates the
                sanctum's traditional Kerala temple architecture.
              </p>
              <p className="font-body-md text-tertiary-fixed">
                Crafted in strict accordance with traditional{' '}
                <strong className="text-secondary-fixed">Kerala Silpa Shastra</strong> by master{' '}
                <strong className="text-secondary-fixed">sthapathis</strong> and hereditary
                artisans, the towering teakwood and brass-clad flagstaff stands as a spiritual axis
                connecting earth and heaven, heralding annual Utsavam festivities for generations to
                come.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md pt-space-sm">
                <div className="bg-tertiary-container p-space-md rounded-lg">
                  <span className="font-label-md uppercase text-secondary-fixed-dim">
                    Craftsmanship
                  </span>
                  <p className="font-title-md text-on-tertiary mt-1">Kerala Silpa Shastra</p>
                </div>
                <div className="bg-tertiary-container p-space-md rounded-lg">
                  <span className="font-label-md uppercase text-secondary-fixed-dim">Artisans</span>
                  <p className="font-title-md text-on-tertiary mt-1">Master Sthapathis</p>
                </div>
                <div className="bg-tertiary-container p-space-md rounded-lg">
                  <span className="font-label-md uppercase text-secondary-fixed-dim">
                    Consecration
                  </span>
                  <p className="font-title-md text-on-tertiary mt-1 tabular-nums">22 June 2026</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-space-md">
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <SacredImage
                  src={TEMPLE_IMAGES.historyKodimaram}
                  alt="Towering Kerala temple Kodimaram brass-clad flagstaff"
                  className="w-full h-80 lg:h-96 object-cover"
                  fallbackTitle="Dwajasthambam"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-tertiary/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-md uppercase text-secondary-fixed">
                      Dwajasthambam
                    </span>
                    <span className="font-body-sm text-on-tertiary">
                      Brass-clad sacred flagstaff
                    </span>
                  </div>
                  <span className="material-symbols-outlined icon-filled text-secondary-fixed text-[28px]">
                    flag
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
