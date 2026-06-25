import { nav, site } from "@/lib/content";

export function Header() {
  const left = nav.links.slice(0, 3);
  const right = nav.links.slice(3);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/40 bg-ink/60 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
        <nav className="hidden items-center gap-6 lg:flex">
          {left.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap font-sans text-[13px] text-cream-dim transition-colors hover:text-cream"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#top"
          className="whitespace-nowrap font-display text-sm uppercase tracking-[0.3em] text-cream lg:absolute lg:left-1/2 lg:-translate-x-1/2"
        >
          {site.brand}
        </a>

        <div className="flex items-center gap-6">
          {right.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden whitespace-nowrap font-sans text-[13px] text-cream-dim transition-colors hover:text-cream lg:inline"
            >
              {l.label}
            </a>
          ))}
          <a
            href={nav.cta.href}
            className="whitespace-nowrap rounded-full border border-orange/60 px-4 py-1.5 font-sans text-[12px] uppercase tracking-[0.15em] text-orange transition-colors hover:bg-orange hover:text-ink"
          >
            {nav.cta.label}
          </a>
        </div>
      </div>
    </header>
  );
}
