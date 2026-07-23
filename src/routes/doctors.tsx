import { createFileRoute } from "@tanstack/react-router";
import { doctors } from "@/lib/hospital-data";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: "Doctors — Meridian General Hospital" },
      { name: "description", content: "Meet our team of board-certified specialists across cardiology, neurology and more." },
    ],
  }),
  component: DoctorsPage,
});

function DoctorsPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <p className="text-sm uppercase tracking-widest text-accent">Physicians</p>
      <h1 className="font-serif text-6xl md:text-7xl mt-6 max-w-3xl leading-[0.95]">
        Meet the people who'll <span className="italic">take care of you.</span>
      </h1>

      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {doctors.map((d) => (
          <article key={d.name} className="group">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
              <img src={d.img} alt={d.name} loading="lazy" width={800} height={1000}
                   className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
            </div>
            <div className="mt-5 flex items-start justify-between gap-2">
              <div>
                <h2 className="font-serif text-xl">{d.name}</h2>
                <p className="text-sm text-muted-foreground mt-1">{d.role}</p>
              </div>
              <span className="text-xs text-accent border border-accent/30 rounded-full px-2 py-1 whitespace-nowrap">{d.years}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{d.bio}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
