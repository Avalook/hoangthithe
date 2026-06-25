import { news } from "@/lib/content";
import { Figure } from "@/components/Figure";
import { Container, SectionLabel } from "@/components/ui";

export function News() {
  return (
    <section
      id="tin-tuc"
      className="relative border-t border-line/40 py-24 md:py-32"
    >
      <Container>
        <div className="mb-12 text-center">
          <SectionLabel>Cập nhật</SectionLabel>
          <h2 className="mt-5 font-display text-3xl text-cream md:text-5xl">
            {news.heading}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {news.items.map((n, i) => (
            <article key={i} className="group cursor-pointer">
              <Figure
                src={n.image}
                alt={n.title}
                className="aspect-[4/3] w-full rounded-sm transition-opacity group-hover:opacity-90"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.25em] text-orange">
                {n.date}
              </p>
              <h3 className="mt-2 font-display text-xl leading-snug text-cream transition-colors group-hover:text-orange">
                {n.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-cream-dim">
                {n.excerpt}
              </p>
              <span className="mt-4 inline-block font-sans text-xs uppercase tracking-[0.2em] text-muted transition-colors group-hover:text-cream">
                Đọc thêm →
              </span>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
