import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { school, stats } from "@/lib/data/school";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { Button } from "@/components/ui/Button";

const highlights = [
  `${school.board} affiliated curriculum from ${school.classRange}`,
  "A safe, supportive campus in Sukulwan Bajar, Gopalganj",
  "Focus on discipline, innovation and holistic growth",
];

export function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal className="relative order-2 lg:order-1">
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl shadow-navy-950/10">
              <Image
                src="/facilities/campus-event-1.jpeg"
                alt="Students of Navbharat Public School taking part in a cultural celebration"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/20 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden w-44 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-navy-950/5 sm:-right-8 sm:block">
              <p className="font-display text-2xl font-bold text-navy-950">
                {school.established}
              </p>
              <p className="text-xs text-ink-600">Year established</p>
            </div>
          </ScrollReveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="About Our School"
              title="A CBSE education built on discipline and care"
              subtitle={school.about}
              className="mb-8"
            />

            <ScrollReveal delay={0.1}>
              <ul className="mb-8 space-y-3.5 text-sm text-ink-600 sm:text-base">
                {highlights.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-gold-600"
                      strokeWidth={2}
                    />
                    {line}
                  </li>
                ))}
              </ul>

              <Button href="#academics" variant="secondary" size="md">
                Read More About Academics
              </Button>
            </ScrollReveal>

            <ScrollReveal
              delay={0.2}
              className="mt-10 grid grid-cols-2 divide-y divide-navy-950/10 border-t border-navy-950/10 pt-8 sm:grid-cols-4 sm:gap-6 sm:divide-y-0"
            >
              {stats.map((stat, i) =>
                stat.id === "established" ? (
                  <div
                    key={stat.id}
                    className={`py-3 sm:py-0 ${i % 2 === 0 ? "sm:border-r sm:border-navy-950/10 sm:pr-6" : ""}`}
                  >
                    <p className="font-display text-3xl font-bold text-navy-950 sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-ink-600">{stat.label}</p>
                  </div>
                ) : (
                  <div
                    key={stat.id}
                    className={`py-3 sm:py-0 ${i % 2 === 0 ? "sm:border-r sm:border-navy-950/10 sm:pr-6" : ""}`}
                  >
                    <StatCounter value={stat.value} suffix={stat.suffix} label={stat.label} />
                  </div>
                )
              )}
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
