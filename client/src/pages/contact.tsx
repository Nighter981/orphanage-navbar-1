import { Phone, ShieldCheck } from "lucide-react";
import OrphanageNavbar from "@/components/OrphanageNavbar";

const phoneNumbers = [
  { id: "main", label: "Main line", number: "+234 803 456 7812" },
  { id: "admin", label: "Admin desk", number: "+234 812 009 3344" },
  { id: "whatsapp", label: "WhatsApp", number: "+234 901 234 5678" },
  { id: "donations", label: "Donations & Sponsorship", number: "+234 706 112 9900" },
];

export default function ContactPage() {
  return (
    <div className="min-h-dvh app-bg" data-testid="page-contact">
      <OrphanageNavbar />

      <main className="mx-auto max-w-6xl px-4 py-10" data-testid="main-contact">
        <header className="space-y-3" data-testid="header-contact">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm"
            data-testid="badge-contact"
          >
            <ShieldCheck className="h-4 w-4 text-primary" />
            Contact
          </div>
          <h1
            className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
            data-testid="text-contact-title"
          >
            Get in touch
          </h1>
          <p
            className="max-w-2xl text-base leading-relaxed text-muted-foreground"
            data-testid="text-contact-subtitle"
          >
            You can contact us through these numbers:
          </p>
        </header>

        <section className="mt-8" data-testid="section-contact-phones">
          <div className="grid gap-3 sm:grid-cols-2" data-testid="grid-contact-phones">
            {phoneNumbers.map((p) => (
              <article
                key={p.id}
                className="group rounded-3xl border border-border bg-card p-5 shadow-sm transition hover:shadow-md"
                data-testid={`card-phone-${p.id}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div
                      className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                      data-testid={`text-phone-label-${p.id}`}
                    >
                      {p.label}
                    </div>
                    <a
                      href={`tel:${p.number.replace(/\s+/g, "")}`}
                      className="mt-1 block font-serif text-xl font-semibold tracking-tight text-foreground underline-offset-4 transition group-hover:underline"
                      data-testid={`link-phone-${p.id}`}
                    >
                      {p.number}
                    </a>
                  </div>

                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-border bg-background/70"
                    data-testid={`icon-phone-${p.id}`}
                    aria-hidden="true"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="mt-10 rounded-3xl border border-border bg-gradient-to-b from-muted/70 to-background p-6 shadow-sm"
          data-testid="section-contact-note"
        >
          <p className="text-sm text-muted-foreground" data-testid="text-contact-note">
            For visits and volunteer coordination, please call ahead so we can prepare and keep the
            children\'s routines undisturbed.
          </p>
        </section>
      </main>
    </div>
  );
}
