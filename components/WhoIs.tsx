import { whoIs, img } from "@/lib/content";
import { Figure } from "@/components/Figure";
import { Container, SectionLabel } from "@/components/ui";

export function WhoIs() {
  return (
    <section id="cau-chuyen" className="relative py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {/* collage chân dung tư liệu */}
          <div className="grid grid-cols-2 gap-4">
            <Figure
              src={img.whoIs[1]}
              alt="Hoàng Thị Thế"
              className="col-span-1 aspect-[3/4] rounded-sm"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <Figure
              src={img.whoIs[2]}
              alt="Hoàng Thị Thế"
              className="col-span-1 mt-10 aspect-[3/4] rounded-sm"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <Figure
              src={img.whoIs[0]}
              alt="Hoàng Thị Thế"
              className="col-span-2 aspect-[16/9] rounded-sm"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* nội dung */}
          <div>
            <SectionLabel>{whoIs.kicker}</SectionLabel>
            <div className="mt-5 flex flex-wrap gap-2">
              {whoIs.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line px-3 py-1 font-sans text-xs uppercase tracking-[0.15em] text-cream-dim"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 space-y-5">
              {whoIs.body.map((p, i) => (
                <p
                  key={i}
                  className="text-pretty font-sans text-[15px] leading-relaxed text-cream-dim md:text-base"
                >
                  {p}
                </p>
              ))}
            </div>
            <p className="mt-6 font-display text-sm italic text-muted">
              {whoIs.caption}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
