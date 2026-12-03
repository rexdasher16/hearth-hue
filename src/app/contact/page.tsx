import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import Notice from "@/components/Notice";
import PageHeader from "@/components/PageHeader";
import LinkButton from "@/components/ui/LinkButton";
import Section from "@/components/ui/Section";
import { disclosure, openingHours, siteConfig } from "@/lib/config";
import { buildGeneralMessage, whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Contact", description: "Demonstration contact details for the fictional shop Hearth & Hue." };
const q = encodeURIComponent(siteConfig.address.mapQuery);

export default function ContactPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Contact" title="Find the showroom" description={disclosure.contact} />
      <Section tone="light" className="!pt-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="card p-6">
              <MapPin className="accent" size={22} aria-hidden="true" />
              <h2 className="mt-3 font-display text-2xl">Address (demo)</h2>
              <p className="muted mt-2 leading-7">{siteConfig.address.lines[0]}<br />{siteConfig.address.lines[1]}</p>
            </div>
            <div className="card p-6">
              <Clock className="accent" size={22} aria-hidden="true" />
              <h2 className="mt-3 font-display text-2xl">Opening hours (illustrative)</h2>
              <ul className="mt-3 space-y-2 text-sm">{openingHours.map((r) => <li key={r.days} className="flex justify-between gap-4"><span className="muted">{r.days}</span><span>{r.hours}</span></li>)}</ul>
            </div>
            <div className="card p-6">
              <MessageCircle className="accent" size={22} aria-hidden="true" />
              <h2 className="mt-3 font-display text-2xl">WhatsApp (KOVA demo line)</h2>
              <p className="muted mt-2 text-sm leading-6">{siteConfig.whatsapp.display}. This is KOVA Technologies&apos; number, used so the demo flow works. It is not a shop line.</p>
              <div className="mt-4"><LinkButton href={whatsappUrl(buildGeneralMessage())}>Message on WhatsApp</LinkButton></div>
            </div>
          </div>
          <div>
            <div className="relative h-[360px] overflow-hidden rounded-lg border hairline bg-clay lg:h-full lg:min-h-[420px]">
              <p className="muted absolute inset-0 flex items-center justify-center p-6 text-center text-sm">Map loading… if it does not appear, use the link below.</p>
              <iframe title="Map of the Lekki Phase 1, Lagos area (demonstration location)" src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="relative h-full w-full border-0" />
            </div>
            <p className="muted mt-3 text-xs">Demonstration location: an area only, not a real showroom.</p>
            <div className="mt-3"><LinkButton variant="outline" size="sm" href={`https://www.google.com/maps/search/?api=1&query=${q}`}>Open in Google Maps</LinkButton></div>
          </div>
        </div>
        <div className="mt-10"><Notice>{disclosure.full}</Notice></div>
      </Section>
    </main>
  );
}
