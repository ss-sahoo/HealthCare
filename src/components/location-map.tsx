import { hospital } from "@/lib/hospital-data";

/** Live embedded map using OpenStreetMap — no API key required. */
export function LocationMap({ height = 480 }: { height?: number }) {
  const { lat, lng, name } = hospital;
  const d = 0.008;
  const bbox = `${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
  const link = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;

  return (
    <div className="rounded-3xl overflow-hidden border border-border bg-card">
      <iframe
        title={`${name} location`}
        src={src}
        style={{ height }}
        className="w-full border-0 block"
        loading="lazy"
      />
      <div className="flex justify-between items-center px-5 py-3 text-xs text-muted-foreground border-t border-border">
        <span>{hospital.address}</span>
        <a href={link} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">
          View larger map ↗
        </a>
      </div>
    </div>
  );
}
