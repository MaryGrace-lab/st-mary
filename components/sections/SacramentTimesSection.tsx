import Image from "next/image";

const cards = [
  {
    title: "Mass",
    image: "/holy-mass.jpeg",
    rows: [
      ["Sunday · All Saints", "6:30am"],
      ["Sunday · St. Mary", "8:00am"],
      ["Sunday · St. Joseph", "11:00am"],
      ["Mon – Sat · St. Mary", "6:30am"],
      ["Wednesday · All Saints", "6:30am"],
    ],
  },
  {
    title: "Adoration",
    image: "/adoration.jpg",
    rows: [
      ["Monday – Thursday", "6:00am"],
      ["Friday", "6:00pm"],
      ["Saturday", "6:00am"],
    ],
    note: "Spend quiet time before the Blessed Sacrament.",
  },
  {
    title: "Confession",
    image: "/confession.jpg",
    rows: [["Monday – Saturday", "After weekday Masses"]],
    note: "Also available by appointment. Contact the parish office.",
  },
];

export default function SacramentTimesSection() {
  return (
    <section id="mass-times" className="scroll-mt-4 bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <h2 className="text-center text-3xl font-bold text-blue-900 lg:text-4xl">
          Sacrament Times
        </h2>
        <div className="gold-divider mt-3" />

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {cards.map((card) => (
            // Gold outer frame of the arch
            <article
              key={card.title}
              className="mx-auto flex w-full max-w-sm flex-col rounded-b-2xl rounded-t-[12rem] border-2 border-gold-500 p-2 shadow-xl transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex flex-1 flex-col overflow-hidden rounded-b-xl rounded-t-[12rem] bg-gray-900">
                <div className="relative h-56 shrink-0">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-gray-900 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col px-6 pb-7 pt-2 text-center">
                  <h3 className="text-2xl font-bold text-white">{card.title}</h3>
                  <span className="mx-auto mt-3 block h-px w-12 bg-gold-500" />

                  <dl className="mt-3 divide-y divide-white/15 text-sm">
                    {card.rows.map(([label, time]) => (
                      <div key={label} className="flex items-center justify-between gap-3 py-2.5 text-left">
                        <dt className="text-white/85">{label}</dt>
                        <dd className="text-right font-bold text-gold-400">{time}</dd>
                      </div>
                    ))}
                  </dl>

                  {card.note && (
                    <p className="mt-auto pt-4 text-sm italic text-white/75">{card.note}</p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}