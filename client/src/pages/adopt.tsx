import { BadgeCheck, HeartHandshake, Home, ShieldCheck } from "lucide-react";
import OrphanageNavbar from "@/components/OrphanageNavbar";
import familyImg from "@/assets/images/about-reading.jpg";
import playImg from "@/assets/images/about-child-portrait_2.jpg";

export default function AdoptPage() {
  const steps = [
    {
      id: "learn",
      title: "Learn & ask questions",
      icon: HeartHandshake,
      body: "We start with a conversation to understand your heart, your home, and how adoption works in Nigeria.",
    },
    {
      id: "screening",
      title: "Screening & guidance",
      icon: ShieldCheck,
      body: "We guide you through the needed documentation and safeguarding steps, with a focus on the child’s safety and stability.",
    },
    {
      id: "match",
      title: "Matching & placement",
      icon: Home,
      body: "If adoption is the right path, we work with approved partners and the appropriate authorities toward a safe placement.",
    },
    {
      id: "followup",
      title: "Follow-up support",
      icon: BadgeCheck,
      body: "We encourage post-placement support and check-ins to help the child adjust and thrive in their new home.",
    },
  ];

  return (
    <div className="min-h-dvh app-bg" data-testid="page-adopt">
      <OrphanageNavbar />

      <main className="mx-auto max-w-6xl px-4 py-10" data-testid="main-adopt">
        <header className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]" data-testid="header-adopt">
          <div className="space-y-4" data-testid="adopt-copy">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm"
              data-testid="badge-adopt"
            >
              <HeartHandshake className="h-4 w-4 text-primary" />
              Adoption
            </div>

            <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl" data-testid="text-adopt-title">
              Adoption guidance & next steps
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground" data-testid="text-adopt-subtitle">
              We’re happy to guide families who are exploring adoption. This page shares the typical steps and how we support child safeguarding.
              For official adoption requirements and approvals, we work with the relevant authorities and trusted partners.
            </p>

            <div className="flex flex-col gap-2 sm:flex-row" data-testid="adopt-cta">
              <a href="/contact" data-testid="link-adopt-contact">
                <button
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95 sm:w-auto"
                  data-testid="button-adopt-contact"
                >
                  Talk to us about adoption
                </button>
              </a>
              <a href="/donate" data-testid="link-adopt-donate">
                <button
                  className="inline-flex w-full items-center justify-center rounded-2xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:bg-muted/70 sm:w-auto"
                  data-testid="button-adopt-donate"
                >
                  Support the home
                </button>
              </a>
            </div>
          </div>

          <div className="grid gap-3" data-testid="adopt-gallery">
            <div
              className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-md app-noise"
              data-testid="card-adopt-hero-image"
            >
              <img
                src={familyImg}
                alt="Children and caregiver"
                className="h-56 w-full object-cover sm:h-64"
                loading="lazy"
                data-testid="img-adopt-hero"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div
                className="absolute bottom-4 left-4 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur"
                data-testid="badge-adopt-hero"
              >
                Child-first, always
              </div>
            </div>

            <div
              className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
              data-testid="card-adopt-secondary-image"
            >
              <img
                src={playImg}
                alt="Children playing"
                className="h-44 w-full object-cover sm:h-48"
                loading="lazy"
                data-testid="img-adopt-secondary"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />
            </div>
          </div>
        </header>

        <section className="mt-8" data-testid="section-adopt-steps">
          <div className="grid gap-4 lg:grid-cols-2" data-testid="grid-adopt-steps">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.id}
                  className="rounded-3xl border border-border bg-card p-6 shadow-sm"
                  data-testid={`card-adopt-step-${s.id}`}
                >
                  <div className="flex items-start gap-3" data-testid={`row-adopt-step-${s.id}`}>
                    <span
                      className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-background/70"
                      aria-hidden="true"
                      data-testid={`icon-adopt-step-${s.id}`}
                    >
                      <Icon className="h-4 w-4 text-primary" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-serif text-lg font-semibold tracking-tight" data-testid={`text-adopt-step-title-${s.id}`}>
                        {s.title}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground" data-testid={`text-adopt-step-body-${s.id}`}>
                        {s.body}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="mt-8 overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-muted/70 to-background shadow-sm"
          data-testid="section-adopt-note"
        >
          <div className="grid gap-2 p-6 sm:p-8" data-testid="adopt-note">
            <h2 className="font-serif text-2xl font-semibold tracking-tight" data-testid="text-adopt-note-title">
              A note on safeguarding
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground" data-testid="text-adopt-note-body">
              Adoption should always be legal, transparent, and centered on the child’s best interest. We do not promise instant placements.
              We work with the appropriate authorities and verified partners to ensure proper safeguarding.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
