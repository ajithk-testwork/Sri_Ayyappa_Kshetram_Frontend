
import { CalendarDays, Sparkles, Flower2 } from "lucide-react";

const consecrationEvents = [
  {
    year: "2016",
    date: "10 July 2016",
    title: "Maha Kumbabhishegam",
    description:
      "A significant spiritual milestone in the history of Sri Ayyappan Temple, marking the sacred Maha Kumbabhishegam.",
    image: "/images/maha-kumbabhishegam.jpg",
    icon: Sparkles,
  },
  {
    year: "2019",
    date: "9 November 2019",
    title: "Nalambala Samarpanam",
    description:
      "A memorable occasion in the temple's development, marking the sacred offering of the Nalambalam.",
    image: "/images/nalambala-samarpanam.jpg",
    icon: Flower2,
  },
];

export function ConsecrationSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F3E9] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/40 bg-[#C99A36]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8A641C]">
            <Sparkles size={14} />
            Sacred Milestones
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#39080D] md:text-5xl">
            Moments of Divine Grace
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#665D52] md:text-base">
            Celebrating the important occasions that have enriched the
            spiritual journey of our temple.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C99A36]" />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {consecrationEvents.map((event) => {
            const Icon = event.icon;

            return (
              <article
                key={event.year}
                className="group overflow-hidden rounded-3xl border border-[#C99A36]/25 bg-white shadow-[0_10px_35px_rgba(57,8,13,0.07)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(57,8,13,0.13)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#E6DCC8]">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#39080D]/75 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-6 flex items-center gap-2 text-sm font-semibold text-[#F8F3E9]">
                    <CalendarDays size={16} className="text-[#E9B949]" />
                    {event.date}
                  </div>

                  <span className="absolute right-5 top-5 rounded-full border border-[#E9B949]/50 bg-[#39080D]/80 px-5 py-2 font-serif text-xl font-bold text-[#E9B949]">
                    {event.year}
                  </span>
                </div>

                <div className="p-7 md:p-9">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#681018] text-[#E9B949]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-bold text-[#39080D]">
                    {event.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#665D52]">
                    {event.description}
                  </p>

                  <div className="mt-6 h-px w-full bg-[#C99A36]/25" />

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#8A641C]">
                    Sri Ayyappan Kshetram · Chennai
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
