import { useState } from 'react';
import {
  EVENING_TIMINGS,
  MORNING_TIMINGS,
  TEMPLE_IMAGES,
} from '../data/templeData';
import { SacredImage } from '../components/SacredImage';

export function TempleTimingsPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText('+91 44 2366 0000');
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="relative w-full -mt-16 pt-28 pb-24 bg-primary overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url('${TEMPLE_IMAGES.timingsHero}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/75 to-primary" />
        <div className="relative z-10 max-w-7xl mx-auto px-margin flex items-end justify-between gap-space-lg">
          <div className="flex flex-col gap-space-sm max-w-3xl">
            <div className="flex items-center gap-space-sm">
              <span className="w-8 h-0.5 bg-secondary-fixed-dim" />
              <span className="font-label-lg uppercase text-secondary-fixed">
                Darshan &amp; Pooja Schedule
              </span>
            </div>
            <h1 className="font-display-lg text-on-primary">Temple Timings</h1>
            <p className="font-body-lg text-inverse-on-surface max-w-2xl">
              Plan your visit to Sri Ayyappa Kshetram, K.K. Nagar, Chennai. Daily darshan and pooja
              schedules follow traditional Kerala temple customs.
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-space-sm text-secondary-fixed-dim/70 [writing-mode:vertical-rl] font-label-md uppercase tracking-widest">
            <span>Est. 1973 • K.K. Nagar</span>
          </div>
        </div>
      </section>

      {/* Main Daily Schedule + Location Card */}
      <section className="relative z-20 max-w-7xl mx-auto px-margin w-full -mt-12 pb-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl shadow-xl p-space-xl flex flex-col justify-between gap-space-lg">
            <div className="flex flex-col gap-space-md">
              <div className="flex items-center justify-between gap-space-md flex-wrap">
                <span className="inline-flex items-center gap-space-xs bg-secondary-container text-on-secondary-container font-label-md uppercase px-space-md py-space-xs rounded-lg">
                  <span className="material-symbols-outlined icon-filled text-[16px]">
                    schedule
                  </span>
                  <span>Daily Schedule</span>
                </span>
                <span className="font-label-md text-on-surface-variant uppercase">
                  Sri Ayyappa Kshetram
                </span>
              </div>

              <div className="flex items-center gap-space-md py-space-xs">
                <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-secondary shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 48 48"
                  >
                    <path
                      d="M24 6c-2 3-3 5-3 7a3 3 0 0 0 6 0c0-2-1-4-3-7z"
                      fill="currentColor"
                      opacity="0.25"
                    />
                    <path d="M24 6c-2 3-3 5-3 7a3 3 0 0 0 6 0c0-2-1-4-3-7z" />
                    <path d="M16 18h16l-2 5H18l-2-5z" />
                    <path d="M24 23v14" />
                    <path d="M14 37h20" />
                    <path d="M11 41h26" />
                  </svg>
                </div>
                <h2 className="font-headline-md text-primary">Daily Darshan &amp; Pooja Timings</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
                <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-sm">
                  <div className="flex items-center gap-space-xs pb-space-xs border-b border-secondary-fixed-dim/40">
                    <span className="material-symbols-outlined text-secondary text-[18px]">
                      wb_twilight
                    </span>
                    <h3 className="font-headline-sm text-primary">Morning</h3>
                  </div>
                  <ul className="flex flex-col gap-space-xs font-body-sm">
                    {MORNING_TIMINGS.map((row) => (
                      <li key={row.time + row.label} className="flex justify-between gap-space-sm py-1">
                        <span className="font-bold text-primary tabular-nums shrink-0">
                          {row.time}
                        </span>
                        <span className="text-on-surface text-right">{row.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-sm">
                  <div className="flex items-center gap-space-xs pb-space-xs border-b border-secondary-fixed-dim/40">
                    <span className="material-symbols-outlined text-secondary text-[18px]">
                      nights_stay
                    </span>
                    <h3 className="font-headline-sm text-primary">Evening</h3>
                  </div>
                  <ul className="flex flex-col gap-space-xs font-body-sm">
                    {EVENING_TIMINGS.map((row) => (
                      <li key={row.time + row.label} className="flex justify-between gap-space-sm py-1">
                        <span className="font-bold text-primary tabular-nums shrink-0">
                          {row.time}
                        </span>
                        <span className="text-on-surface text-right">{row.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-md uppercase text-on-surface-variant">
                  Temple Office Helpline
                </span>
                <span className="font-headline-sm text-primary tabular-nums">+91 44 2366 0000</span>
              </div>
              <div className="flex flex-wrap items-center gap-space-sm">
                <a
                  className="inline-flex items-center justify-center gap-space-sm bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-lg uppercase px-space-lg py-3 rounded-lg shadow-sm"
                  href="tel:+914423660000"
                >
                  <span className="material-symbols-outlined text-[18px]">call</span>
                  <span>Contact Temple Office</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center justify-center gap-space-xs bg-surface-container-high text-on-surface hover:bg-secondary-container hover:text-on-secondary-container transition-colors font-label-lg uppercase px-space-md py-3 rounded-lg cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container rounded-xl shadow-md p-space-lg flex flex-col justify-between gap-space-md">
            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-label-md uppercase text-secondary">Temple Location</span>
                <span className="material-symbols-outlined text-primary text-[20px]">
                  location_on
                </span>
              </div>
              <h3 className="font-headline-sm text-primary">Sri Ayyappa Kshetram</h3>
              <p className="font-body-md text-on-surface">
                C.P.W.D Quarters, K.K. Nagar,
                <br />
                Chennai – 78, Tamil Nadu
              </p>
            </div>
            <div
              className="w-full h-52 bg-cover bg-center rounded-xl shadow-sm"
              style={{ backgroundImage: `url('${TEMPLE_IMAGES.timingsMap}')` }}
              aria-label="C.P.W.D Quarters, K.K. Nagar, Chennai"
            />
            <div className="bg-surface-container-low rounded-lg p-space-md flex items-start gap-space-sm">
              <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                info
              </span>
              <p className="font-body-sm text-on-surface-variant">
                Daily darshan, abhishekam, and deeparadhana timings are displayed on the temple
                notice board at the main entrance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal & Festival Schedule Highlights */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs max-w-2xl">
              <span className="font-label-lg uppercase text-secondary">
                02. Annual &amp; Monthly Observances
              </span>
              <h2 className="font-headline-lg text-primary">
                Seasonal &amp; Festival Schedule Highlights
              </h2>
            </div>
            <p className="font-body-sm text-on-surface-variant max-w-md">
              Exact timings for all seasonal poojas, processions, and special darshan hours are
              announced at the temple notice board.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
            {[
              {
                badge: 'Nov – Jan',
                badgeClass: 'bg-tertiary text-on-tertiary',
                title: 'Mandala-Makaravilakku Season',
                desc: 'Extended darshan hours, special Neyyabhishekam, and evening Deeparadhana observances throughout the sacred 41-day Mandala-Makaravilakku period.',
                image: TEMPLE_IMAGES.timingsMandala,
              },
              {
                badge: 'Monthly',
                badgeClass: 'bg-secondary-container text-on-secondary-container',
                title: 'Monthly Malayalam Masam Poojas',
                desc: 'Special rituals held on the first day of every Malayalam month (Masapirappu), alongside auspicious observances such as Vishu, Karkidakam, and Chingam.',
                image: TEMPLE_IMAGES.timingsMasam,
              },
              {
                badge: 'Annual Festival',
                badgeClass: 'bg-primary text-on-primary',
                title: 'Thiru Uthsavam',
                desc: 'The annual temple festival featuring Kodiyettam (flag hoisting), traditional percussion, Utsava Bali, and the sacred Aarattu procession.',
                image: TEMPLE_IMAGES.timingsUthsavam,
              },
            ].map((card) => (
              <article
                key={card.title}
                className="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <SacredImage
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={card.title}
                  />
                  <span
                    className={`absolute top-space-md left-space-md font-label-md uppercase px-space-sm py-space-xs rounded-lg ${card.badgeClass}`}
                  >
                    {card.badge}
                  </span>
                </div>
                <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                  <div className="flex flex-col gap-space-sm">
                    <h3 className="font-headline-sm text-primary">{card.title}</h3>
                    <p className="font-body-md text-on-surface-variant">{card.desc}</p>
                  </div>
                  <div className="bg-surface-container rounded-lg p-space-sm flex items-center gap-space-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-[18px]">
                      campaign
                    </span>
                    <span className="font-body-sm">
                      Exact timings announced at the temple notice board
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full bg-surface py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-primary text-on-primary rounded-xl p-space-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg shadow-lg">
            <div className="flex flex-col gap-space-xs max-w-2xl">
              <span className="font-label-md uppercase text-secondary-fixed">
                Planning a Group Darshan or Special Seva?
              </span>
              <h3 className="font-headline-md text-on-primary">Reach Out to the Temple Office</h3>
              <p className="font-body-md text-inverse-on-surface">
                For the latest updates on daily darshan hours, special pooja bookings, or festival
                schedules, please call our office at +91 44 2366 0000 or visit the temple notice
                board at C.P.W.D Quarters, K.K. Nagar, Chennai – 78.
              </p>
            </div>
            <a
              className="inline-flex items-center justify-center gap-space-sm bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors font-label-lg uppercase px-space-lg py-3 rounded-lg shrink-0 tabular-nums"
              href="tel:+914423660000"
            >
              <span className="material-symbols-outlined text-[18px]">call</span>
              <span>Call +91 44 2366 0000</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
