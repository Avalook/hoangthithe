import { partners } from "@/lib/content";
import { Container, SectionLabel } from "@/components/ui";

export function Partners() {
  return (
    <section className="relative border-t border-line/40 py-24 md:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-[300px_1fr] md:gap-16">
          <div>
            <SectionLabel>{partners.kicker}</SectionLabel>
            <h2 className="mt-5 font-display text-3xl text-cream md:text-4xl">
              {partners.heading}
            </h2>
          </div>

          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {partners.groups.map((g) => (
              <div key={g.role}>
                <dt className="font-sans text-[11px] uppercase tracking-[0.25em] text-orange">
                  {g.role}
                </dt>
                <dd className="mt-2 space-y-1">
                  {g.names.map((n, i) => (
                    <p key={i} className="font-display text-lg text-cream">
                      {n}
                    </p>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
