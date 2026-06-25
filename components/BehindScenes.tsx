import { behind, img } from "@/lib/content";
import { Figure } from "@/components/Figure";
import { Container, SectionLabel } from "@/components/ui";
import { clsx } from "@/lib/clsx";

export function BehindScenes() {
  return (
    <section id="hau-truong" className="relative">
      {/* dải chân dung đen trắng lớn */}
      <div className="relative h-[60vh] min-h-[320px] w-full">
        <Figure
          src={img.oldWoman}
          alt="Hoàng Thị Thế những năm cuối đời"
          sizes="100vw"
          position="center 28%"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <Container className="py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          {/* collage ảnh hậu trường */}
          <div className="grid grid-cols-2 gap-4">
            {behind.photos.map((p, i) => (
              <Figure
                key={i}
                src={p}
                alt="Tư liệu hậu trường"
                className={clsx("aspect-square rounded-sm", i % 2 === 1 && "mt-8")}
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            ))}
          </div>

          {/* nội dung */}
          <div className="self-center">
            <SectionLabel>{behind.kicker}</SectionLabel>
            <h2 className="mt-5 font-display text-3xl text-cream md:text-4xl">
              {behind.heading}
            </h2>
            <div className="mt-6 space-y-5">
              {behind.body.map((p, i) => (
                <p
                  key={i}
                  className="font-sans text-sm leading-relaxed text-cream-dim md:text-base"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
