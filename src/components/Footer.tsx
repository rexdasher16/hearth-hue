import Link from "next/link";
import { disclosure, navigation, openingHours, siteConfig } from "@/lib/config";
import Container from "./ui/Container";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="tone-dark">
      <Container className="py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label="Hearth & Hue, home" className="inline-block"><Logo tone="dark" /></Link>
            <p className="mt-4 font-display text-xl italic accent">{siteConfig.tagline}</p>
            <p className="muted mt-4 max-w-sm text-sm leading-6">{disclosure.full}</p>
          </div>
          <div>
            <h2 className="eyebrow accent">Explore</h2>
            <ul className="mt-4 space-y-3">
              {[...navigation, { name: "Cart", href: "/cart" }, { name: "Wishlist", href: "/wishlist" }].map((item) => (
                <li key={item.href}><Link href={item.href} className="muted text-sm transition-colors hover:text-peach">{item.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow accent">Showroom (demo details)</h2>
            <p className="muted mt-4 text-sm leading-6">{siteConfig.address.lines[0]}<br />{siteConfig.address.lines[1]}</p>
            <ul className="mt-4 space-y-1.5 text-sm">
              {openingHours.map((row) => (
                <li key={row.days} className="flex justify-between gap-4"><span className="muted">{row.days}</span><span>{row.hours}</span></li>
              ))}
            </ul>
            <p className="muted mt-4 text-xs leading-5">{disclosure.contact}</p>
          </div>
        </div>
        <div className="hairline mt-12 space-y-3 border-t pt-6 text-xs">
          <p className="muted">{disclosure.order}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="muted">© Hearth &amp; Hue demo website. {disclosure.images} No real shop is represented.</p>
            <p className="muted">
              Website demonstration by{" "}
              <a href={siteConfig.kova.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-oat underline underline-offset-2 hover:text-peach">{siteConfig.kova.name}</a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
