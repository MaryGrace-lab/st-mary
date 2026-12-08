import Link from "next/link";

const actions = [
  { title: "Plan your visit", text: "Find us at Obe Quarter, Sapele Road.", href: "/contact" },
  { title: "Book a Mass", text: "Offer a Mass for your intentions.", href: "/mass-booking" },
  { title: "Join a ministry", text: "Serve and grow with the parish.", href: "/ministries" },
  { title: "Give", text: "Support the work of the Church.", href: "/give" },
];

export default function VisitSection() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
        {actions.map((a) => (
          <Link key={a.href} href={a.href} className="group border-t border-gray-300 pt-5">
            <h3 className="text-xl font-bold text-gray-900 group-hover:underline">{a.title} →</h3>
            <p className="mt-2 text-sm text-gray-600">{a.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}