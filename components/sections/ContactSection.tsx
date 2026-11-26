import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialChannelIcon } from "@/components/ui/SocialChannelIcon";
import { CONFIRMED_CONTACT_CHANNELS } from "@/data/profile";

export function ContactSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          id="contact-heading"
          eyebrow="Contacto"
          title="Canales de comunicación"
          description="Canales directos para consultas profesionales, revisión de repositorios y contacto por correo electrónico."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {CONFIRMED_CONTACT_CHANNELS.map((channel) => {
            const isExternal = channel.id !== "email";
            return (
              <a
                key={channel.id}
                href={channel.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group flex flex-col justify-between rounded-xl border border-white/[0.09] bg-surface p-6 transition-colors duration-200 hover:border-accent/45 hover:bg-surface-hover focus-visible:border-accent/60 focus-visible:bg-surface-hover"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent transition-colors duration-200 group-hover:border-accent/40 group-hover:bg-accent/15">
                      <SocialChannelIcon id={channel.id} />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-ink-primary">
                    {channel.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {channel.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/[0.06] pt-4 font-mono text-xs text-accent break-all">
                  {channel.value}
                  {isExternal ? (
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  ) : null}
                </p>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
