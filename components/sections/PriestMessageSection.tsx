import Image from "next/image";
import Link from "next/link";

export default function PriestMessageSection() {
  return (
    <section className="bg-gray-900 py-12 lg:py-16">
      <div className="mx-auto grid max-w-6xl items-center px-5 md:px-10 lg:grid-cols-12">
        {/* Photo */}
        <div className="rounded-lg border-2 border-gold-500 p-2 lg:col-span-6 lg:col-start-1 lg:row-start-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <Image
              src="/father.jpeg"
              alt="Rev. Fr. Alphonsus Eromosele Ahiaegbe, Parish Priest"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Letter */}
        <article className="relative z-10 mx-3 -mt-8 rounded-lg bg-[#fdf9ee] p-6 shadow-2xl md:p-10 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:mx-0 lg:mt-0">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">
            Welcome
          </p>
          <h2 className="mt-2 text-3xl font-bold text-blue-900 lg:text-4xl">
            A Charge from the Priest
          </h2>
          <span className="mt-4 block h-px w-16 bg-gold-500" />

          <p className="mt-5 leading-relaxed text-gray-700 first-letter:float-left first-letter:mr-2 first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-red-800">
            In the name of the clergy, religious and royal faithful of the Catholic
            Archdiocese of Benin City, I welcome you to St. Mary Catholic Church,
            Obe Quarter. As your shepherd, I encourage every parishioner to remain
            steadfast in faith, devoted to the sacraments, and committed to the
            mission of spreading the Gospel of our Lord Jesus Christ through love
            and service to one another.
          </p>

          <div className="mt-6 border-t border-gold-500/40 pt-4">
            <p className="text-lg font-bold italic text-blue-900">
              Rev. Fr. Alphonsus Eromosele Ahiaegbe
            </p>
            <p className="text-sm text-gray-600">Parish Priest</p>
          </div>

          <Link
            href="/about"
            className="mt-6 inline-block rounded-full bg-blue-900 px-6 py-3 text-sm font-bold text-white hover:bg-blue-800"
          >
            Read full message →
          </Link>
        </article>
      </div>
    </section>
  );
}