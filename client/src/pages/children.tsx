import { HeartPulse, ShieldCheck, Stethoscope, Utensils } from "lucide-react";
import OrphanageNavbar from "@/components/OrphanageNavbar";
import learnImg from "@/assets/images/about-learning.jpg";
import playImg from "@/assets/images/about-child-portrait_2.jpg";
import careImg from "@/assets/images/about-reading.jpg";

export default function OurChildrenPage() {
  const focusAreas = [
    {
      id: "nutrition",
      title: "Nutrition & daily meals",
      icon: Utensils,
      body: "We prioritize balanced meals and safe drinking water, with routines that support healthy growth and energy for school and play.",
      metric: "Daily meals & snacks",
    },
    {
      id: "health",
      title: "Health checks & hygiene",
      icon: Stethoscope,
      body: "Regular check-ins, basic first-aid readiness, and hygiene habits help prevent illness and keep children active and comfortable.",
      metric: "Routine check-ins",
    },
    {
      id: "safety",
      title: "Safe supervision",
      icon: ShieldCheck,
      body: "Children are supported by caregivers through supervised routines, safe spaces, and clear guidance—so they can relax and thrive.",
      metric: "Trusted caregivers",
    },
    {
      id: "wellbeing",
      title: "Emotional wellbeing",
      icon: HeartPulse,
      body: "We build confidence through consistent care, encouragement, and activities that help children feel seen, valued, and hopeful.",
      metric: "Care + connection",
    },
  ];

  const cards = [
    {
      id: "learning",
      img: learnImg,
      alt: "Children learning",
      label: "Learning & growth",
    },
    {
      id: "play",
      img: playImg,
      alt: "Children playing",
      label: "Play & creativity",
    },
    {
      id: "care",
      img: careImg,
      alt: "Children together",
      label: "Care & community",
    },
  ];

  return (
    <div className="min-h-dvh app-bg" data-testid="page-children">
      <OrphanageNavbar />

      <main className="mx-auto max-w-6xl px-4 py-10" data-testid="main-children">
        <header className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]" data-testid="header-children">
          <div className="space-y-4" data-testid="children-copy">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm"
              data-testid="badge-children"
            >
              <HeartPulse className="h-4 w-4 text-primary" />
              Our Children
            </div>

            <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl" data-testid="text-children-title">
              Wellbeing, every day
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground" data-testid="text-children-subtitle">
              The children’s wellbeing is at the heart of Hope Haven Nigeria. We focus on the basics that matter most—safe care,
              healthy routines, learning support, and a warm community where every child can belong.
            </p>

            <div className="grid gap-3 sm:grid-cols-2" data-testid="grid-children-focus">
              {focusAreas.map((f) => {
                const Icon = f.icon;
                return (
                  <article
                    key={f.id}
                    className="rounded-3xl border border-border bg-card p-5 shadow-sm"
                    data-testid={`card-children-focus-${f.id}`}
                  >
                    <div className="flex items-start gap-3" data-testid={`row-children-focus-${f.id}`}>
                      <span
                        className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-background/70"
                        aria-hidden="true"
                        data-testid={`icon-children-focus-${f.id}`}
                      >
                        <Icon className="h-4 w-4 text-primary" />
                      </span>
                      <div className="min-w-0">
                        <div
                          className="font-serif text-lg font-semibold tracking-tight"
                          data-testid={`text-children-focus-title-${f.id}`}
                        >
                          {f.title}
                        </div>
                        <p
                          className="mt-1 text-sm leading-relaxed text-muted-foreground"
                          data-testid={`text-children-focus-body-${f.id}`}
                        >
                          {f.body}
                        </p>
                        <div
                          className="mt-3 inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground/80"
                          data-testid={`text-children-focus-metric-${f.id}`}
                        >
                          {f.metric}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3" data-testid="children-gallery">
            {cards.map((c) => (
              <div
                key={c.id}
                className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-md app-noise"
                data-testid={`card-children-image-${c.id}`}
              >
                <img
                  src={c.img}
                  alt={c.alt}
                  className="h-44 w-full object-cover sm:h-52"
                  loading="lazy"
                  data-testid={`img-children-${c.id}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div
                  className="absolute bottom-3 left-3 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur"
                  data-testid={`badge-children-image-${c.id}`}
                >
                  {c.label}
                </div>
              </div>
            ))}
          </div>
        </header>

        <section
          className="mt-8 overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-muted/70 to-background shadow-sm"
          data-testid="section-children-note"
        >
          <div className="grid gap-4 p-6 sm:p-8" data-testid="children-note">
            <h2 className="font-serif text-2xl font-semibold tracking-tight" data-testid="text-children-note-title">
              What your support helps provide
            </h2>
            <div className="grid gap-3 sm:grid-cols-3" data-testid="grid-children-support">
              {[
                { id: "school", title: "School needs", body: "Uniforms, books, fees support, and learning materials." },
                { id: "clinic", title: "Clinic visits", body: "Checkups, basic medication, and emergency support." },
                { id: "home", title: "Safe home", body: "Beds, hygiene supplies, and secure daily routines." },
              ].map((i) => (
                <div
                  key={i.id}
                  className="rounded-2xl border border-border bg-background/70 p-4 shadow-xs"
                  data-testid={`card-children-support-${i.id}`}
                >
                  <div className="text-sm font-semibold" data-testid={`text-children-support-title-${i.id}`}>
                    {i.title}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground" data-testid={`text-children-support-body-${i.id}`}>
                    {i.body}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row" data-testid="children-cta">
              <a href="/donate" data-testid="link-children-donate">
                <button
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95 sm:w-auto"
                  data-testid="button-children-donate"
                >
                  Support a child
                </button>
              </a>
              <a href="/contact" data-testid="link-children-contact">
                <button
                  className="inline-flex w-full items-center justify-center rounded-2xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:bg-muted/70 sm:w-auto"
                  data-testid="button-children-contact"
                >
                  Contact us
                </button>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
