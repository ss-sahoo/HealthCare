import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hospital-hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Meridian General Hospital" },
      { name: "description", content: "Nearly five decades of research-grade medicine delivered by people who remember your name." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const values = [
    { title: "Human-first", body: "We design every space and process around what a family would want for its own." },
    { title: "Research-grade", body: "Level II trauma, NICU, and one of the state's leading cardiac cath labs." },
    { title: "Always open", body: "Our emergency team is on-site 24 hours a day, every day of the year." },
  ];

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-12 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="text-sm uppercase tracking-widest text-accent">About</p>
          <h1 className="font-serif text-6xl md:text-7xl mt-6 leading-[0.95]">
            A hospital that <span className="italic">feels human.</span>
          </h1>
        </div>
        <div className="md:col-span-7 space-y-6 text-lg text-muted-foreground md:pt-16">
          <p>
            For nearly five decades, Meridian has served the region with a rare combination:
            research-grade medicine delivered by people who remember your name.
          </p>
          <p>
            Everything we build starts from a single question:
            <span className="text-foreground italic font-serif"> "What would we want for our own family?"</span>
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <img src={heroImg} alt="Hospital campus" loading="lazy" width={1600} height={1200} className="rounded-3xl w-full h-[420px] object-cover" />
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden mt-16">
        {values.map((v) => (
          <div key={v.title} className="bg-background p-10">
            <h3 className="font-serif text-3xl">{v.title}</h3>
            <p className="text-muted-foreground mt-4">{v.body}</p>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24 text-center">
        <h2 className="font-serif text-4xl">Come see the campus.</h2>
        <Link to="/contact" className="inline-block mt-6 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm">
          Plan your visit
        </Link>
      </section>
    </>
  );
}
