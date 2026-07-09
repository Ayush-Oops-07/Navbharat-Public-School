import Image from "next/image";
import { founders, leadership } from "@/lib/data/leadership";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Leadership() {
  const sortedFounders = [...founders].sort((a, b) => a.order - b.order);
  const sortedStaff = [...leadership].sort((a, b) => a.order - b.order);

  return (
    <section id="leadership" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Leadership"
          title="The people behind Navbharat"
          align="center"
          className="mx-auto"
        />

        {/* Founders — spotlight treatment, distinct from the staff grid below */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {sortedFounders.map((founder, i) => (
            <ScrollReveal
              key={founder.id}
              delay={i * 0.1}
              className="group relative overflow-hidden rounded-3xl bg-navy-950 p-8 text-center shadow-xl ring-1 ring-navy-950/10"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-500/20 blur-2xl transition-opacity duration-500 group-hover:opacity-80" />
              <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full ring-4 ring-gold-500/40 transition-transform duration-500 group-hover:scale-105 sm:h-32 sm:w-32">
                <Image
                  src={founder.image}
                  alt={`${founder.name}, ${founder.role}`}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>
              <p className="relative mt-5 font-display text-lg font-bold text-white">
                {founder.name}
              </p>
              <span className="relative mt-2 inline-block rounded-full bg-gold-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold-500">
                {founder.role}
              </span>
            </ScrollReveal>
          ))}
        </div>

        {/* Staff — supporting grid */}
        <ScrollReveal className="mt-16 text-center">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-ink-600">
            Our Team
          </p>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {sortedStaff.map((member, i) => (
            <ScrollReveal
              key={member.id}
              delay={(i % 4) * 0.06}
              className="group text-center"
            >
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[180px] overflow-hidden rounded-2xl shadow-sm ring-1 ring-navy-950/5">
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  fill
                  sizes="(min-width: 1024px) 18vw, (min-width: 640px) 25vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 font-display text-sm font-bold text-navy-950 sm:text-base">
                {member.name}
              </p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-gold-600">
                {member.role}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
