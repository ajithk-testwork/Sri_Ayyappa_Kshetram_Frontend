import { useEffect, useState } from 'react';
import {
  PageRoute,
  TEMPLE_IMAGES,
  THIRU_UTHSAVAM_ELEMENTS,
} from '../data/templeData';
import { SacredImage } from '../components/SacredImage';

interface FestivalsEventsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function FestivalsEventsPage({ onNavigate }: FestivalsEventsPageProps) {
  const [selectedUthsavamIdx, setSelectedUthsavamIdx] = useState<number | null>(null);
  const [countdown, setCountdown] = useState({
    days: '00',
    hours: '00',
    mins: '00',
    secs: '00',
    isAnniversary: false,
  });

  useEffect(() => {
    const consecrationTime = new Date('2026-06-22T06:00:00+05:30').getTime();
    const anniversaryTime = new Date('2027-06-22T06:00:00+05:30').getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const isPast = now >= consecrationTime;
      const target = isPast ? anniversaryTime : consecrationTime;
      const diff = Math.max(0, target - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      setCountdown({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        mins: String(mins).padStart(2, '0'),
        secs: String(secs).padStart(2, '0'),
        isAnniversary: isPast,
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeDetail =
    selectedUthsavamIdx !== null
      ? THIRU_UTHSAVAM_ELEMENTS[selectedUthsavamIdx].detail
      : 'Select any of the 8 sacred elements above to view its traditional Kerala Tantric significance.';

  return (
    <div className="flex flex-col w-full">
      {/* 1. Page Hero Banner */}
      <section className="relative w-full -mt-16 pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-primary text-on-primary">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('${TEMPLE_IMAGES.festivalsHero}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/50" />
        <div className="relative max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-0.5 bg-secondary-fixed-dim inline-block" />
              <span className="font-label-md uppercase tracking-widest text-secondary-fixed">
                Festivals &amp; Events
              </span>
            </div>
            <h1 className="font-display-lg text-on-primary mb-5">Annual Sacred Celebrations</h1>
            <p className="font-body-lg text-inverse-on-surface max-w-2xl">
              Experience the timeless rhythm of Kerala Tantric rituals, sacred processions, and
              community Annadhanam at Sri Ayyappa Kshetram, K.K. Nagar.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-surface/90 backdrop-blur-md text-on-surface px-5 py-4 rounded-xl shadow-xl shrink-0">
            <div className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined icon-filled">temple_hindu</span>
            </div>
            <div>
              <p className="font-label-md uppercase text-on-surface-variant">Heritage Distinction</p>
              <p className="font-title-md text-primary tabular-nums">1 of 5 Chennai Temples</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Section: Thiru Uthsavam */}
      <section className="relative max-w-7xl mx-auto w-full px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="font-label-md uppercase text-secondary">
                01. Flagship Seven-Day Festival
              </span>
            </div>
            <h2 className="font-headline-lg text-primary">Thiru Uthsavam</h2>
            <p className="font-body-lg text-on-surface">
              Sri Ayyappa Kshetram is proudly{' '}
              <strong className="text-primary">one among five Ayyappan temples in Chennai</strong>{' '}
              celebrating the traditional seven-day Thiru Uthsavam with full Kerala Tantric
              grandeur.
            </p>
            <p className="font-body-md text-on-surface-variant">
              From the auspicious hoisting of the sacred flag to the ceremonial Aarattu bath, every
              ritual is performed with strict Vedic precision by traditional Tantris, accompanied by
              Panchavadyam, Chenda Melam, and daily Annadhanam for thousands of devotees.
            </p>
            <div className="relative rounded-xl overflow-hidden shadow-lg mt-2 bg-surface-container">
              <SacredImage
                src={TEMPLE_IMAGES.festivalsUthsavam}
                alt="Traditional Kerala temple caparisoned ceremonial procession during Thiru Uthsavam"
                className="w-full h-64 object-cover"
                fallbackTitle="Thiru Uthsavam"
              />
              <div className="p-5 bg-surface-container-lowest">
                <div className="flex items-center justify-between">
                  <span className="font-label-md uppercase text-secondary">
                    7-Day Tantric Observance
                  </span>
                  <span className="material-symbols-outlined text-primary">auto_awesome</span>
                </div>
                <p className="font-title-md text-on-surface mt-1">Full Kerala Tantric Grandeur</p>
              </div>
            </div>
          </div>

          {/* Right 8 Elements Bento Grid */}
          <div className="lg:col-span-7">
            <div className="bg-surface-container-low rounded-xl p-6 lg:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-label-md uppercase text-on-surface-variant">
                    Eight Sacred Pillars
                  </span>
                  <h3 className="font-headline-sm text-primary">
                    Rituals &amp; Offerings of Thiru Uthsavam
                  </h3>
                </div>
                <span className="hidden sm:inline-block font-label-md text-secondary uppercase">
                  Click to inspect
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {THIRU_UTHSAVAM_ELEMENTS.map((item, idx) => {
                  const isActive = selectedUthsavamIdx === idx;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => setSelectedUthsavamIdx(idx)}
                      className={`text-left transition-all p-5 rounded-xl group cursor-pointer ${
                        isActive
                          ? 'bg-secondary-container/40 shadow-md'
                          : 'bg-surface-container-lowest hover:bg-secondary-container/25 shadow-sm'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-label-md text-secondary tabular-nums">
                          {item.num}
                        </span>
                        <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
                          {item.icon}
                        </span>
                      </div>
                      <h4 className="font-title-md text-on-surface mt-2">{item.title}</h4>
                      <p className="font-body-sm text-on-surface-variant mt-1">{item.sub}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 p-4 rounded-xl bg-primary text-on-primary flex items-center gap-3 shadow-sm">
                <span className="material-symbols-outlined text-secondary-fixed shrink-0">info</span>
                <p className="font-body-sm text-inverse-on-surface">{activeDetail}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Kodimaram Prathishta Section */}
      <section className="w-full bg-tertiary text-on-tertiary py-16 lg:py-24 relative overflow-hidden">
        <svg
          className="absolute -right-24 -top-24 w-96 h-96 text-secondary-fixed-dim opacity-10 pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          viewBox="0 0 200 200"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="90" />
          <circle cx="100" cy="100" r="70" />
          <circle cx="100" cy="100" r="50" />
          <circle cx="100" cy="100" r="30" />
          <path d="M100 10 L100 190 M10 100 L190 100 M36 36 L164 164 M164 36 L36 164" />
        </svg>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="inline-flex items-center gap-2 bg-tertiary-container text-secondary-fixed px-4 py-1.5 rounded-lg w-fit">
                <span className="material-symbols-outlined icon-filled text-[18px]">stars</span>
                <span className="font-label-md uppercase tracking-wider">
                  Historic Temple Milestone
                </span>
              </div>
              <h2 className="font-display-lg text-secondary-fixed">Kodimaram Prathishta</h2>
              <div className="flex flex-wrap items-center gap-4 text-tertiary-fixed">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-fixed-dim">
                    calendar_month
                  </span>
                  <span className="font-title-lg text-on-tertiary tabular-nums">22 June 2026</span>
                </div>
                <span className="text-secondary-fixed-dim">•</span>
                <span className="font-body-md text-tertiary-fixed">
                  Sri Ayyappa Kshetram, K.K. Nagar
                </span>
              </div>
              <p className="font-body-lg text-tertiary-fixed max-w-2xl">
                {countdown.isAnniversary
                  ? 'Following the historic consecration of the sacred flagstaff (Kodimaram) on 22 June 2026, devotees gather annually for the Kodimaram Prathishta Vardhanthi with grand Vedic homams and Kalashabhishekam.'
                  : 'Join us for the once-in-a-generation consecration of the newly crafted sacred flagstaff (Kodimaram), performed with grand Vedic homams, Kalashabhishekam, and Tantric Prathishta rites.'}
              </p>

              <div>
                <span className="font-label-md uppercase text-secondary-fixed-dim block mb-2">
                  {countdown.isAnniversary
                    ? 'Countdown to Prathishta Anniversary (22 June 2027)'
                    : 'Countdown to Consecration'}
                </span>
                <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-lg">
                  {[
                    { value: countdown.days, label: 'Days' },
                    { value: countdown.hours, label: 'Hours' },
                    { value: countdown.mins, label: 'Mins' },
                    { value: countdown.secs, label: 'Secs' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="bg-tertiary-container rounded-xl p-3 sm:p-4 text-center shadow-md"
                    >
                      <span className="font-headline-md text-secondary-fixed block tabular-nums">
                        {unit.value}
                      </span>
                      <span className="font-label-md uppercase text-tertiary-fixed">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('online-booking')}
                  className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors font-label-lg uppercase px-6 py-3 rounded-lg shadow-md cursor-pointer"
                >
                  <span>Sponsor Prathishta Seva</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden shadow-xl bg-tertiary-container">
                <SacredImage
                  src={TEMPLE_IMAGES.festivalsKodimaram}
                  alt="Ornate golden temple Kodimaram flagstaff gleaming against twilight blue sky"
                  className="w-full h-80 lg:h-96 object-cover"
                  fallbackTitle="Kodimaram Prathishta"
                />
                <div className="p-5 bg-tertiary-container text-on-tertiary">
                  <p className="font-label-md uppercase text-secondary-fixed-dim">
                    Auspicious Muhurtham
                  </p>
                  <p className="font-title-md text-on-tertiary mt-1">
                    Consecration of the Sacred Flagstaff
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Annual Devotional Calendar */}
      <section className="max-w-7xl mx-auto w-full px-6 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-label-md uppercase text-secondary">
              03. Year-Round Observances
            </span>
            <h2 className="font-headline-lg text-primary mt-2">Annual Devotional Calendar</h2>
          </div>
          <p className="font-body-md text-on-surface-variant max-w-md">
            Mark your calendar for the sacred seasons, Kerala harvest festivals, and monthly
            spiritual gatherings at the Kshetram.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {[
            {
              period: 'Nov – Jan',
              icon: 'local_fire_department',
              title: 'Mandala Pooja & Makaravilakku',
              desc: 'The 41-day Mandala Vratham season culminating in Mandala Pooja and Makaravilakku, featuring daily Neyyabhishekam, Irumudi Kettu ceremonies, and special evening Deeparadhana.',
              footerTag: '41-Day Sacred Season',
              cta: 'Book Seva',
              route: 'online-booking' as PageRoute,
            },
            {
              period: 'Apr & Aug/Sep',
              icon: 'spa',
              title: 'Vishu & Onam Celebrations',
              desc: 'Traditional Kerala New Year Vishukkani darshan at dawn, Vishukkaineettam blessings, and vibrant Thiruvonam celebrations with floral Athapookalam and community Sadhya.',
              footerTag: 'Kerala Heritage Festivals',
              cta: 'View Timings',
              route: 'temple-timings' as PageRoute,
            },
            {
              period: 'Sep / Oct',
              icon: 'menu_book',
              title: 'Navaratri & Vidyarambham',
              desc: 'Nine nights of Devi worship, Bommai Kolu display, Ayudha Pooja, and auspicious Vijayadashami Vidyarambham initiation into letters for young children.',
              footerTag: '9 Nights of Shakti',
              cta: 'Register Child',
              route: 'online-booking' as PageRoute,
            },
            {
              period: 'Monthly • Uthram',
              icon: 'graphic_eq',
              title: 'Monthly Bhajanai & Sahasranama Japam',
              desc: 'Congregational Ayyappa Bhajanai, Lalitha Sahasranama, and Vishnu Sahasranama parayanam held every month on auspicious star days and Saturdays.',
              footerTag: 'Community Chanting',
              cta: 'Join Group',
              route: 'contact-us' as PageRoute,
            },
          ].map((item) => (
            <article
              key={item.title}
              className="bg-surface-container-lowest rounded-xl p-7 shadow-md hover:shadow-xl transition-shadow flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-label-md uppercase text-secondary tabular-nums">
                    {item.period}
                  </span>
                  <span className="material-symbols-outlined icon-filled text-secondary text-[28px]">
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-headline-sm text-primary mb-2">{item.title}</h3>
                <p className="font-body-md text-on-surface-variant">{item.desc}</p>
              </div>
              <div className="flex items-center justify-between pt-4 bg-surface-container-low -mx-7 -mb-7 px-7 py-4 rounded-b-xl">
                <span className="font-label-md text-on-surface-variant uppercase">
                  {item.footerTag}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="font-label-lg text-primary hover:text-secondary transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{item.cta}</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
