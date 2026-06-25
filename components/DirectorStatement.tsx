import { director, img } from "@/lib/content";
import { Figure } from "@/components/Figure";
import { Container, SectionLabel } from "@/components/ui";

export function DirectorStatement() {
  return (
    <section className="relative border-t border-line/40 py-24 md:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-[300px_1fr] md:gap-16">
          <div>
            <Figure
              src={img.director}
              alt={director.name}
              className="aspect-[3/4] w-full max-w-[300px] rounded-sm grayscale"
              sizes="300px"
            />
            <p className="mt-4 font-display text-lg text-cream">{director.name}</p>
          </div>

          <div>
            <SectionLabel>{director.kicker}</SectionLabel>
            <blockquote className="mt-6 text-pretty font-display text-xl leading-relaxed text-cream/90 md:text-[1.7rem] md:leading-[1.6]">
              {director.quote}
            </blockquote>
          </div>
        </div>
      </Container>
    </section>
  );
}
