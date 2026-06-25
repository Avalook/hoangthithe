import { site, nav } from "@/lib/content";
import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line/50 py-16">
      <Container className="text-center">
        <p className="font-display text-2xl uppercase tracking-[0.3em] text-cream">
          {site.brand}
        </p>
        <p className="mt-3 font-display text-xs uppercase tracking-[0.5em] text-gold">
          {site.tagline}
        </p>

        <nav className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-sans text-[13px] text-cream-dim transition-colors hover:text-cream"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <p className="mt-10 font-sans text-xs text-muted">
          © 2026 {site.brand}. Mọi quyền được bảo lưu.
        </p>
      </Container>
    </footer>
  );
}
