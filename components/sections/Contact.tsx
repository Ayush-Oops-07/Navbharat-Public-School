import { MapPin, Phone, Mail } from "lucide-react";
import { school } from "@/lib/data/school";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="bg-mist py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact Us"
          title="We'd love to hear from you"
          subtitle="Have a question about admissions or campus life? Reach out — our team responds promptly."
          align="center"
          className="mx-auto mb-14"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <ScrollReveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-950/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-100 text-navy-900"><MapPin size={20} /></span>
                  <div>
                    <p className="font-display text-sm font-bold text-navy-950">
                      Address
                    </p>
                    <p className="mt-1 text-sm text-ink-600">
                      {school.address.line1}
                      <br />
                      {school.address.line2}
                    </p>
                    <a
                      href={school.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-semibold text-navy-900 underline underline-offset-4"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-950/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-100 text-navy-900"><Phone size={20} /></span>
                  <div>
                    <p className="font-display text-sm font-bold text-navy-950">
                      Phone
                    </p>
                    <a
                      href={school.phoneHref}
                      className="mt-1 block text-sm text-ink-600 hover:text-navy-900"
                    >
                      {school.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-950/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366]"><WhatsAppIcon width={20} height={20} /></span>
                  <div>
                    <p className="font-display text-sm font-bold text-navy-950">
                      WhatsApp
                    </p>
                    <a
                      href={school.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm text-ink-600 hover:text-navy-900"
                    >
                      Book admission via WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-950/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-100 text-navy-900"><Mail size={20} /></span>
                  <div>
                    <p className="font-display text-sm font-bold text-navy-950">
                      Email
                    </p>
                    <a
                      href={`mailto:${school.email}`}
                      className="mt-1 block break-all text-sm text-ink-600 hover:text-navy-900"
                    >
                      {school.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[180px] flex-1 overflow-hidden rounded-2xl shadow-sm ring-1 ring-navy-950/5">
                <iframe
                  title="Navbharat Public School location map"
                  src={school.mapEmbedUrl}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.1}
            className="lg:col-span-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-950/5 sm:p-8"
          >
            <ContactForm />
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
