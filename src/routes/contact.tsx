import { createFileRoute } from "@tanstack/react-router";
import { ContactList } from "@/components/contact-list";
import { LocationMap } from "@/components/location-map";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location — Meridian General Hospital" },
      { name: "description", content: "Find our address, phone numbers, emergency line and live map location." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="bg-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12">
        <div>
          <p className="text-sm uppercase tracking-widest text-accent">Visit us</p>
          <h1 className="font-serif text-6xl md:text-7xl mt-6 leading-[0.95]">
            We're here, <span className="italic">day and night.</span>
          </h1>
          <p className="mt-6 text-muted-foreground max-w-md">
            Walk-ins welcome for urgent care. For scheduled consultations, please book ahead
            so we can hold your preferred time with the right specialist.
          </p>
          <div className="mt-10">
            <ContactList />
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <LocationMap height={560} />
        </div>
      </div>
    </section>
  );
}
