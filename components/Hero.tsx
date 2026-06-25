import { hero, img } from "@/lib/content";
import { Figure } from "@/components/Figure";

export function Hero() {
  return (
    <section id="top" className="relative">
      {/* chân dung minh hoạ phủ từ trên cùng */}
      <div className="relative h-[68vh] min-h-[460px] w-full">
        <Figure
          src={img.heroFace}
          alt="Minh hoạ chân dung Hoàng Thị Thế"
          priority
          sizes="100vw"
          position="center 32%"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-[rgba(255,246,215,0.06)] mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/10 via-ink/25 to-ink" />
      </div>

      {/* khối tựa đề */}
      <div className="relative z-10 -mt-40 px-6 pb-20 text-center md:-mt-52">
        <h1 className="font-display text-[clamp(2.75rem,9vw,6.5rem)] font-medium uppercase leading-[0.95] tracking-[0.02em] text-cream">
          {hero.title}
        </h1>
        <p className="mt-5 font-display text-sm uppercase tracking-[0.55em] text-gold md:text-base">
          {hero.subtitle}
        </p>
        <p className="mx-auto mt-8 max-w-xl text-pretty font-sans text-sm leading-relaxed text-cream-dim md:text-base">
          {hero.intro}
        </p>

        <div className="mt-14 flex flex-col items-center gap-2 text-muted">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em]">
            Cuộn xuống
          </span>
          <span className="h-10 w-px bg-gradient-to-b from-orange/70 to-transparent" />
        </div>
      </div>
    </section>
  );
}
