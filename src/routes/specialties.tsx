import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { specialties } from "@/lib/hospital-data";

export const Route = createFileRoute("/specialties")({
  head: () => ({
    meta: [
      { title: "Specialties — Meridian General Hospital" },
      { name: "description", content: "Fourteen departments including cardiology, neurology, pediatrics, orthopedics, and more." },
    ],
  }),
  component: SpecialtiesPage,
});

function SpecialtiesPage() {
  return (
    <section className="bg-primary text-primary-foreground min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <p className="text-sm uppercase tracking-widest text-accent">Specialties</p>
        <h1 className="font-serif text-6xl md:text-7xl mt-6 max-w-3xl leading-[0.95]">
          Fourteen departments.<br />
          <span className="italic">One standard of care.</span>
        </h1>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-primary-foreground/10 rounded-3xl overflow-hidden">
          {specialties.map(({ icon: Icon, name, desc }) => (
            <div key={name} className="bg-primary p-8 group hover:bg-primary-foreground/5 transition">
              <Icon className="w-8 h-8 text-accent" strokeWidth={1.5} />
              <h2 className="font-serif text-2xl mt-6">{name}</h2>
              <p className="text-sm mt-3 opacity-70 leading-relaxed">{desc}</p>
              <div className="mt-6 text-xs uppercase tracking-widest opacity-60 group-hover:opacity-100 flex items-center gap-2">
                Learn more <ArrowUpRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
