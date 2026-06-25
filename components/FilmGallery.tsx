import { film } from "@/lib/content";
import { Figure } from "@/components/Figure";
import { Container } from "@/components/ui";

export function FilmGallery() {
  return (
    <section
      id="hinh-anh-phim"
      className="relative border-t border-line/40 py-24 md:py-32"
    >
      <Container>
        <div className="text-center">
          <h2 className="font-display text-3xl text-cream md:text-5xl">
            {film.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-sm leading-relaxed text-cream-dim md:text-base">
            {film.intro}
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5">
          {film.stills.map((s, i) => (
            <Figure
              key={i}
              src={s}
              alt={`Khung hình phim ${i + 1}`}
              className="aspect-video w-full rounded-sm"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
