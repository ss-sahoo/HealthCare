import { createFileRoute, Link } from "@tanstack/react-router";
import { Ambulance, ArrowUpRight } from "lucide-react";
import heroImg from "@/assets/hospital-hero.jpg";
import { hospital, specialties, doctors } from "@/lib/hospital-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meridian General Hospital — Compassionate Care" },
      { name: "description", content: "340-bed multi-specialty hospital with 24/7 emergency care in Portland, OR." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-20">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-6">
              Est. 1978 · 340-bed multi-specialty hospital
            </p>
            <h1 className="font-serif text-6xl md:text-8xl leading-[0.95]">
              Compassionate care,<br />
              <span className="italic text-accent">modern medicine.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              Meridian General brings together 120+ specialists across 14 departments — with an
              emergency room that never sleeps and a philosophy that patients come first.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/doctors" className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm hover:bg-primary/90">
                Meet our specialists
              </Link>
              <a href={`tel:${hospital.emergency}`} className="rounded-full border border-foreground/20 px-6 py-3 text-sm inline-flex items-center gap-2 hover:bg-secondary">
                <Ambulance className="w-4 h-4 text-accent" /> Emergency · {hospital.emergency}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[["47", "Years"], ["120+", "Specialists"], ["24/7", "Emergency"]].map(([n, l]) => (
                <div key={l}>
                  <div className="font-serif text-4xl">{n}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 rounded-3xl overflow-hidden">
          <img src={heroImg} alt="Meridian General Hospital exterior" width={1600} height={1200} className="w-full h-[520px] object-cover" />
        </div>
      </section>

      {/* SPECIALTIES PREVIEW */}
      <section className="bg-primary text-primary-foreground py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <p className="text-sm uppercase tracking-widest text-accent">Specialties</p>
              <h2 className="font-serif text-5xl mt-4 max-w-lg">Fourteen departments. One standard of care.</h2>
            </div>
            <Link to="/specialties" className="text-sm underline underline-offset-4 opacity-80 hover:opacity-100">
              View all →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-primary-foreground/10 rounded-3xl overflow-hidden">
            {specialties.slice(0, 3).map(({ icon: Icon, name, desc }) => (
              <div key={name} className="bg-primary p-8">
                <Icon className="w-8 h-8 text-accent" strokeWidth={1.5} />
                <h3 className="font-serif text-2xl mt-6">{name}</h3>
                <p className="text-sm mt-3 opacity-70">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS PREVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-14 flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-sm uppercase tracking-widest text-accent">Physicians</p>
            <h2 className="font-serif text-5xl mt-4 max-w-2xl">Meet the people who'll take care of you.</h2>
          </div>
          <Link to="/doctors" className="text-sm underline underline-offset-4 inline-flex items-center gap-1">
            All doctors <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((d) => (
            <article key={d.name} className="group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
                <img src={d.img} alt={d.name} loading="lazy" width={800} height={1000}
                     className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
              </div>
              <div className="mt-5">
                <h3 className="font-serif text-xl">{d.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{d.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
