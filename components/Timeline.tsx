import { timeline } from "@/lib/content";
import { Figure } from "@/components/Figure";
import { Container, SectionLabel } from "@/components/ui";

export function Timeline() {
  return (
    <section id="timeline" className="relative border-t border-line/40 py-24 md:py-32">
      <Container>
        <div className="mb-14 text-center">
          <SectionLabel>Dòng thời gian</SectionLabel>
        </div>

        <div className="divide-y divide-line/60">
          {timeline.map((t) => (
            <div
              key={t.year}
              className="grid items-center gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-12"
            >
              <div className="font-display text-[clamp(3.25rem,9vw,7rem)] font-medium leading-none text-cream md:col-span-4">
                {t.year}
              </div>
              <div className="md:col-span-4">
                <p className="font-sans text-lg leading-snug text-cream md:text-xl">
                  {t.text}
                </p>
              </div>
              <div className="md:col-span-4">
                <Figure
                  src={t.image}
                  alt={t.text}
                  className="aspect-[4/3] w-full rounded-sm"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
