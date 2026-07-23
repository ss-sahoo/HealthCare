import { Phone, Mail, MapPin, Clock, Ambulance } from "lucide-react";
import { hospital } from "@/lib/hospital-data";

const items = [
  { icon: MapPin,   label: "Address",   value: hospital.address },
  { icon: Phone,    label: "Main line",  value: hospital.phone,     href: `tel:${hospital.phone}` },
  { icon: Ambulance,label: "Emergency", value: hospital.emergency,  href: `tel:${hospital.emergency}` },
  { icon: Mail,     label: "Email",     value: hospital.email,      href: `mailto:${hospital.email}` },
  { icon: Clock,    label: "Hours",     value: hospital.hours },
];

export function ContactList() {
  return (
    <ul className="space-y-5">
      {items.map(({ icon: Icon, label, value, href }) => (
        <li key={label} className="flex items-start gap-4">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Icon className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
            {href ? (
              <a href={href} className="mt-0.5 text-sm font-medium hover:underline underline-offset-4">
                {value}
              </a>
            ) : (
              <p className="mt-0.5 text-sm font-medium">{value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
