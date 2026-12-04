
import {
  BookOpen,
  HandHeart,
  Music,
  Users,
  Flower2,
  Sparkles,
} from "lucide-react";

const activities = [
  {
    title: "Bhajanai",
    subtitle: "Devotional Singing",
    description:
      "Devotees come together to sing devotional songs and offer prayers to Lord Ayyappa.",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=900&auto=format&fit=crop&q=85",
    alt: "Devotional musical gathering",
    icon: Music,
  },
  {
    title: "Sahasranama Japam",
    subtitle: "Sacred Chanting",
    description:
      "A devotional practice of chanting the thousand sacred names of the Lord.",
    image:
      "https://images.unsplash.com/photo-1604608672516-8d1c4b7f8c6a?w=900&auto=format&fit=crop&q=85",
    alt: "Traditional prayer and spiritual worship",
    icon: Flower2,
  },
  {
    title: "Children's Devotional Classes",
    subtitle: "Learning & Values",
    description:
      "Devotional classes encourage children to learn spiritual values and traditions.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=85",
    alt: "Children participating in a learning activity",
    icon: BookOpen,
  },
  {
    title: "Social Welfare",
    subtitle: "Service to Society",
    description:
      "Community-oriented activities reflect the spirit of compassion and service.",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=900&auto=format&fit=crop&q=85",
    alt: "Community volunteering activity",
    icon: HandHeart,
  },
];

export function DevotionalActivities() {
  return (
    <section className="relative overflow-hidden bg-[#F8F3E9] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A36]/40 bg-[#C99A36]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8A641C]">
            <Sparkles size={14} />
            Beyond Worship
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#39080D] md:text-5xl">
            Devotion, Learning & Service
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#665D52] md:text-base">
            The temple encourages spiritual learning, devotional activities
            and community welfare, bringing devotees together in faith and service.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C99A36]" />
        </div>

        {/* Activity cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <article
                key={activity.title}
                className="group overflow-hidden rounded-2xl border border-[#C99A36]/25 bg-white shadow-[0_8px_30px_rgba(57,8,13,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(57,8,13,0.12)]"
              >
                <div className="relative h-56 overflow-hidden bg-[#E6DCC8]">
                  <img
                    src={activity.image}
                    alt={activity.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#39080D]/65 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-[#39080D]/75 text-[#E9B949] backdrop-blur-sm">
                    <Icon size={21} />
                  </span>

                  <span className="absolute bottom-4 right-5 font-serif text-3xl font-bold text-white/70">
                    0{index + 1}
                  </span>
                </div>

                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A77A23]">
                    {activity.subtitle}
                  </span>

                  <h3 className="mt-3 font-serif text-xl font-bold text-[#39080D]">
                    {activity.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#665D52]">
                    {activity.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom message */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#C99A36]/30 bg-[#E6DCC8]/50 px-6 py-8 text-center">
          <Users size={28} className="text-[#8A641C]" />

          <h3 className="font-serif text-xl font-bold text-[#39080D]">
            Together in Faith & Community
          </h3>

          <p className="max-w-2xl text-sm leading-7 text-[#665D52]">
            Through devotion, spiritual education and social welfare,
            the temple continues to nurture a strong sense of community.
          </p>
        </div>
      </div>
    </section>
  );
}
