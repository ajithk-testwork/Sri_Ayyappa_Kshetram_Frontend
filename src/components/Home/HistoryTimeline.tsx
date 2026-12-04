
import { CalendarDays, Landmark, Sparkles, Flag } from "lucide-react";

const milestones = [
  {
    year: "1973",
    date: "2 September 1973",
    title: "Beginning of the Bhajana Madam",
    description:
      "Sri Gopalan Kutty Guruswamy, Sri Kuttan Guruswamy and other saints established the Bhajana Madam within the CPWD Quarters premises at K.K. Nagar, Chennai.",
    icon: Landmark,
  },
  {
    year: "1991",
    date: "Vaikasi – Uthram Nakshatram",
    title: "Panchaloka Vigraha Prathishta",
    description:
      "The Panchaloka Vigraha Prathishta was performed under the guidance of Jagathguru Sri Chandrashekarendra Saraswathy Swamigal of Kanchi, with Thanthri Brahmashree Kizhakumpatt Vasudevan Namboothiripad.",
    icon: Sparkles,
  },
  {
    year: "2016",
    date: "10 July 2016",
    title: "Maha Kumbabhishegam",
    description:
      "The temple celebrated its Maha Kumbabhishegam, marking an important milestone in its spiritual journey.",
    icon: Landmark,
  },
  {
    year: "2019",
    date: "9 November 2019",
    title: "Nalambala Samarpanam",
    description:
      "The Nalambala Samarpanam was performed as another significant step in the temple's development.",
    icon: Flag,
  },
  {
    year: "2026",
    date: "22 June 2026",
    title: "Kodimaram Prathishta",
    description:
      "The temple's Kodimaram, designed by Unnikrishnan Namboothiri and constructed by Gopinathan and Shaji, was consecrated by Thanthri Brahmashree Kizhakumpatt Vasudevan Namboothiripad.",
    icon: Sparkles,
  },
];

export function HistoryTimeline() {
  return (
    <section className="relative overflow-hidden bg-[#F8F3E9] py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#C99A36]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#681018]/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/40 bg-[#C99A36]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8A641C]">
            <CalendarDays size={14} />
            Our Journey
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#39080D] md:text-5xl">
            A Legacy of Devotion
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#665D52] md:text-base">
            From a humble Bhajana Madam to a sacred temple, discover the
            milestones that shaped our spiritual journey.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C99A36]" />
        </div>

        <div className="relative mx-auto max-w-4xl">
          {/* Timeline center line */}
          <div className="absolute bottom-8 left-5 top-8 w-px bg-[#C99A36]/50 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-14">
            {milestones.map((item, index) => {
              const Icon = item.icon;
              const isRight = index % 2 === 1;

              return (
                <div
                  key={item.year}
                  className={`relative flex items-start md:items-center ${
                    isRight ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline marker */}
                  <div className="absolute left-5 top-7 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#F8F3E9] bg-[#681018] text-[#E9B949] shadow-md md:left-1/2">
                    <Icon size={16} />
                  </div>

                  {/* Content card */}
                  <div
                    className={`ml-14 w-full rounded-2xl border border-[#C99A36]/25 bg-white p-6 shadow-[0_8px_30px_rgba(57,8,13,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(57,8,13,0.12)] md:ml-0 md:w-[calc(50%-42px)] ${
                      isRight ? "md:text-left" : "md:text-right"
                    }`}
                  >
                    <span className="font-serif text-3xl font-bold text-[#C99A36]">
                      {item.year}
                    </span>

                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#8A641C]">
                      {item.date}
                    </p>

                    <h3 className="mt-3 font-serif text-xl font-bold text-[#39080D]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#665D52]">
                      {item.description}
                    </p>
                  </div>

                  {/* Opposite side year label */}
                  <div
                    className={`hidden w-[calc(50%-42px)] md:block ${
                      isRight ? "text-right" : "text-left"
                    }`}
                  >
                    <span className="font-serif text-5xl font-bold text-[#681018]/10">
                      {item.year}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
