import Link from "next/link";
import { CalendarHeart, HandHeart, MapPin, Users } from "lucide-react";

const actions = [
  { title: "Plan your visit", text: "Find us at Obe Quarter, Sapele Road.", href: "/contact", icon: MapPin },
  { title: "Book a Mass", text: "Offer a Mass for your intentions.", href: "/mass-booking", icon: CalendarHeart },
  { title: "Join a ministry", text: "Serve and grow with the parish.", href: "/ministries", icon: Users },
  { title: "Give", text: "Support the work of the Church.", href: "/give", icon: HandHeart },
];

export default function VisitSection() {
  return (
    <section className="bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-blue-900 lg:text-4xl">Come and be part of us</h2>
          <div className="gold-divider mt-3" />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {actions.map(({ title, text, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col items-center rounded-b-2xl rounded-t-[8rem] border border-gold-500 bg-[#fdf9ee] px-4 pb-6 pt-8 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-blue-900 hover:shadow-xl"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-900 text-gold-400 group-hover:bg-white group-hover:text-blue-900">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-blue-900 group-hover:text-white">{title}</h3>
              <p className="mt-2 text-sm text-gray-600 group-hover:text-white/80">{text}</p>
              <span className="mt-auto pt-4 text-sm font-bold text-gold-600 group-hover:text-gold-400">
                Open →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}