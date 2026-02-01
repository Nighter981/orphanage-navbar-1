import OrphanageNavbar from "@/components/OrphanageNavbar";
import sponsorImg from "@/assets/images/quick-sponsor.png";
import visitImg from "@/assets/images/quick-visit.png";
import storiesImg from "@/assets/images/quick-stories.png";

export default function HomePage() {
  return (
    <div className="min-h-dvh app-bg" data-testid="page-home">
      <OrphanageNavbar />

      <main className="mx-auto max-w-6xl px-4 py-10" data-testid="main-home">
        <section
          className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-md app-noise"
          data-testid="section-hero"
        >
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute -top-24 -left-20 h-64 w-64 rounded-full bg-primary/18 blur-3xl" />
            <div className="absolute -bottom-28 -right-24 h-72 w-72 rounded-full bg-secondary/22 blur-3xl" />
            <div className="absolute left-1/2 top-10 h-32 w-32 -translate-x-1/2 rounded-full bg-accent/40 blur-2xl" />
          </div>

          <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="space-y-5" data-testid="hero-copy">
              <h1
                className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
                data-testid="text-hero-title"
              >
                A safe home. A brighter future.
              </h1>
              <p
                className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                data-testid="text-hero-subtitle"
              >
                Hope Haven Nigeria provides love, shelter, education and healthcare for
                children who need it most. Join us—your support changes lives.
              </p>

              <div className="flex flex-col gap-2 sm:flex-row" data-testid="hero-cta">
                <a href="/donate" data-testid="link-hero-donate">
                  <button
                    className="inline-flex w-full items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95 sm:w-auto"
                    data-testid="button-hero-donate"
                  >
                    Donate now
                  </button>
                </a>
                <a href="#volunteer" data-testid="link-hero-volunteer">
                  <button
                    className="inline-flex w-full items-center justify-center rounded-2xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:bg-muted/70 sm:w-auto"
                    data-testid="button-hero-volunteer"
                  >
                    Volunteer
                  </button>
                </a>
              </div>

              <div
                className="grid gap-3 pt-2 sm:grid-cols-3"
                data-testid="grid-hero-stats"
              >
                {[
                  { label: "Children cared for", value: "120+" },
                  { label: "Years serving", value: "10" },
                  { label: "Community partners", value: "35" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-border bg-background/70 px-4 py-3"
                    data-testid={`card-stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div
                      className="font-serif text-xl font-semibold"
                      data-testid={`text-stat-value-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {s.value}
                    </div>
                    <div
                      className="text-xs text-muted-foreground"
                      data-testid={`text-stat-label-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4" data-testid="hero-side">
              <div
                className="rounded-3xl border border-border bg-gradient-to-b from-muted/70 to-background p-5 shadow-sm"
                data-testid="card-quick-actions"
              >
                <div
                  className="text-sm font-semibold text-foreground"
                  data-testid="text-quick-actions-title"
                >
                  Quick actions
                </div>
                <div className="mt-3 grid gap-2" data-testid="grid-quick-actions">
                  <a
                    href="#sponsor"
                    className="group relative overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition hover:shadow-md"
                    data-testid="link-sponsor"
                  >
                    <div className="absolute inset-0" aria-hidden="true">
                      <img
                        src={sponsorImg}
                        alt="Smiling Nigerian child"
                        className="h-full w-full scale-[1.02] object-cover opacity-[0.38] blur-[0.2px] transition duration-300 group-hover:opacity-[0.55]"
                        data-testid="img-quick-sponsor"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/25" />
                    </div>
                    <div className="relative flex items-center justify-between gap-3 px-4 py-3">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold" data-testid="text-quick-sponsor-title">
                          Sponsor a child
                        </div>
                        <div
                          className="mt-0.5 text-xs text-muted-foreground"
                          data-testid="text-quick-sponsor-subtitle"
                        >
                          Monthly support for school & care
                        </div>
                      </div>
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-border bg-background/70"
                        data-testid="badge-quick-sponsor"
                        aria-hidden="true"
                      >
                        <span className="h-2 w-2 rounded-full bg-primary" />
                      </span>
                    </div>
                  </a>

                  <a
                    href="#visit"
                    className="group relative overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition hover:shadow-md"
                    data-testid="link-visit"
                  >
                    <div className="absolute inset-0" aria-hidden="true">
                      <img
                        src={visitImg}
                        alt="Children reading with a caregiver"
                        className="h-full w-full scale-[1.02] object-cover opacity-[0.38] blur-[0.2px] transition duration-300 group-hover:opacity-[0.55]"
                        data-testid="img-quick-visit"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/25" />
                    </div>
                    <div className="relative flex items-center justify-between gap-3 px-4 py-3">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold" data-testid="text-quick-visit-title">
                          Book a visit
                        </div>
                        <div
                          className="mt-0.5 text-xs text-muted-foreground"
                          data-testid="text-quick-visit-subtitle"
                        >
                          Plan a safe, guided visit
                        </div>
                      </div>
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-border bg-background/70"
                        data-testid="badge-quick-visit"
                        aria-hidden="true"
                      >
                        <span className="h-2 w-2 rounded-full bg-secondary" />
                      </span>
                    </div>
                  </a>

                  <a
                    href="#stories"
                    className="group relative overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition hover:shadow-md"
                    data-testid="link-stories"
                  >
                    <div className="absolute inset-0" aria-hidden="true">
                      <img
                        src={storiesImg}
                        alt="Nigerian child writing"
                        className="h-full w-full scale-[1.02] object-cover opacity-[0.38] blur-[0.2px] transition duration-300 group-hover:opacity-[0.55]"
                        data-testid="img-quick-stories"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/25" />
                    </div>
                    <div className="relative flex items-center justify-between gap-3 px-4 py-3">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold" data-testid="text-quick-stories-title">
                          Read success stories
                        </div>
                        <div
                          className="mt-0.5 text-xs text-muted-foreground"
                          data-testid="text-quick-stories-subtitle"
                        >
                          See real impact over time
                        </div>
                      </div>
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-border bg-background/70"
                        data-testid="badge-quick-stories"
                        aria-hidden="true"
                      >
                        <span className="h-2 w-2 rounded-full bg-primary" />
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <div
                className="rounded-3xl border border-border bg-card p-5 shadow-sm"
                data-testid="card-impact"
              >
                <div
                  className="text-sm font-semibold"
                  data-testid="text-impact-title"
                >
                  Today’s impact
                </div>
                <div
                  className="mt-2 text-sm text-muted-foreground"
                  data-testid="text-impact-body"
                >
                  Every donation goes toward food, school supplies, medical care and a
                  safe, loving environment.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
