import Image from "next/image";
import Link from "next/link";

const pillars = [
  { title: "Know", text: "Grow in faith through catechism and Bible study.", href: "/catechism" },
  { title: "Follow", text: "Live the Gospel by serving in a parish ministry.", href: "/ministries" },
  { title: "Adore", text: "Meet him in the Mass and in Eucharistic Adoration.", href: "#mass-times" },
];

export default function WelcomeSection() {
  return (
    <section className="bg-white py-10 lg:py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        {/* Altar photo in an arched frame */}
        <div className="mx-auto w-full max-w-sm rounded-b-2xl rounded-t-[12rem] border-2 border-gold-500 p-2 shadow-xl">
          <div className="relative aspect-[3/4] overflow-hidden rounded-b-xl rounded-t-[12rem]">
            <Image
              src="/altar.png"
              alt="The altar of St. Mary Catholic Church"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="text-center lg:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">
            Our parish
          </p>
          <h2 className="mt-3 text-4xl font-bold text-blue-900 lg:text-5xl">
            Seeking to <em className="text-gold-600">know</em>,{" "}
            <em className="text-gold-600">follow</em>, and{" "}
            <em className="text-gold-600">adore</em> Jesus Christ
          </h2>
          <p className="mt-5 leading-relaxed text-gray-600 lg:text-lg">
            Through the Sacraments, Bible studies, and fellowship, we strive to
            provide the community with the eternal truth of our Catholic faith.
          </p>

          <div className="mt-8 grid gap-6 border-t border-gold-500/40 pt-6 sm:grid-cols-3">
            {pillars.map((p) => (
              <Link key={p.title} href={p.href} className="group">
                <h3 className="text-2xl font-bold text-blue-900">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.text}</p>
                <span className="mt-2 inline-block text-sm font-bold text-gold-600 group-hover:underline">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}