import Image from "next/image";

type Cleric = { name: string; role: string; photo?: string };

// To show a photo, put it in public/clergy and add its path, e.g. photo: "/clergy/pope.jpg"
const clergy: Cleric[] = [
  {
    name: "His Holiness Pope Leo XIV",
    role: "Supreme Pontiff of the Universal Church",
    photo: "/clergy/pope-leo.jpg",
  },
  {
    name: "Most Rev. Donatus Aihmiosion Ogun",
    role: "Bishop of Uromi and Apostolic Administrator of the Archdiocese of Benin City",
    photo: "/clergy/bishop-ogun.jpg",
  },
  {
    name: "Rev. Fr. Alphonsus Eromosele Ahiaegbe",
    role: "Parish Priest, St. Mary Catholic Church",
    photo: "/clergy/parish-priest.jpeg",
  },
];

export default function ClergySection() {
  return (
    <section className="bg-[#faf7f0] py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">
            Our shepherds
          </p>
          <h2 className="mt-2 text-3xl font-bold text-blue-900 lg:text-4xl">Clergy Profile</h2>
          <div className="gold-divider mt-3" />
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-10">
          {clergy.map((person) => (
            <figure key={person.name} className="w-64 text-center">
              <div className="mx-auto w-52 rounded-full border-2 border-gold-500 p-2">
                <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-full bg-blue-900">
                  {person.photo ? (
                    <Image
                      src={person.photo}
                      alt={person.name}
                      fill
                      sizes="13rem"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span aria-hidden="true" className="text-5xl text-gold-400">✝</span>
                  )}
                </div>
              </div>
              <figcaption className="mt-5">
                <h3 className="text-lg font-bold text-blue-900">{person.name}</h3>
                <p className="mt-2 text-sm text-gray-600">{person.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}