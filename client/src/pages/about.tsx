import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import OrphanageNavbar from "@/components/OrphanageNavbar";
import portrait1 from "@/assets/images/about-child-portrait_1.jpg";
import portrait2 from "@/assets/images/about-child-portrait_2.jpg";
import learning1 from "@/assets/images/about-learning_1.jpg";
import reading1 from "@/assets/images/about-reading_1.jpg";

export default function AboutPage() {
  return (
    <div className="min-h-dvh app-bg" data-testid="page-about">
      <OrphanageNavbar />

      <main className="mx-auto max-w-6xl px-4 py-10" data-testid="main-about">
        <header className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]" data-testid="header-about">
          <div className="space-y-3" data-testid="about-copy">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm"
              data-testid="badge-about"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              About
            </div>
            <h1
              className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
              data-testid="text-about-title"
            >
              A home built on care
            </h1>
            <p
              className="max-w-2xl text-base leading-relaxed text-muted-foreground"
              data-testid="text-about-subtitle"
            >
              Hope Haven Nigeria is a caring orphanage home committed to safety, stability and
              opportunity. We provide daily care, education support, and life skills so every child can
              grow with dignity, confidence and hope.
            </p>

            <div className="grid gap-3 sm:grid-cols-2" data-testid="about-highlights">
              {["Safe shelter & daily care", "Education support", "Health & wellbeing", "Mentorship & life skills"].map(
                (t, idx) => (
                  <div
                    key={t}
                    className="rounded-2xl border border-border bg-background/70 px-4 py-3 shadow-xs"
                    data-testid={`chip-about-${idx}`}
                  >
                    <div className="text-sm font-semibold" data-testid={`text-chip-${idx}`}> {t} </div>
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="grid gap-3" data-testid="about-gallery">
            <div
              className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-md app-noise"
              data-testid="img-about-hero"
            >
              <img
                src={learning1}
                alt="Children learning together"
                className="h-56 w-full object-cover sm:h-64"
                loading="lazy"
                data-testid="img-about-learning"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div
                className="absolute bottom-4 left-4 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur"
                data-testid="badge-about-photos"
              >
                Our everyday moments
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2" data-testid="grid-about-portraits">
              {[{ id: "p1", src: portrait1 }, { id: "p2", src: portrait2 }].map((p) => (
                <div
                  key={p.id}
                  className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
                  data-testid={`card-about-portrait-${p.id}`}
                >
                  <img
                    src={p.src}
                    alt="Portrait"
                    className="h-44 w-full object-cover sm:h-48"
                    loading="lazy"
                    data-testid={`img-about-portrait-${p.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />
                </div>
              ))}
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-4 lg:grid-cols-3" data-testid="grid-about-cards">
          {[
            {
              id: "mission",
              title: "Our mission",
              icon: HeartHandshake,
              body: "To raise children in a secure, nurturing environment and help them thrive through education, healthcare and mentorship.",
            },
            {
              id: "safeguarding",
              title: "Safeguarding",
              icon: ShieldCheck,
              body: "Child safety is our priority. We use supervised routines, visitor protocols and trusted partners to protect wellbeing.",
            },
            {
              id: "community",
              title: "Community",
              icon: Sparkles,
              body: "We work with local caregivers, educators, and community partners to provide stable support and long-term opportunities.",
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <article
                key={c.id}
                className="rounded-3xl border border-border bg-card p-6 shadow-sm"
                data-testid={`card-about-${c.id}`}
              >
                <div className="flex items-start gap-3" data-testid={`row-about-${c.id}`}>
                  <span
                    className="grid h-10 w-10 place-items-center rounded-2xl border border-border bg-background/70"
                    data-testid={`icon-about-${c.id}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4 text-primary" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className="font-serif text-lg font-semibold tracking-tight"
                      data-testid={`text-about-card-title-${c.id}`}
                    >
                      {c.title}
                    </div>
                    <p
                      className="mt-1 text-sm leading-relaxed text-muted-foreground"
                      data-testid={`text-about-card-body-${c.id}`}
                    >
                      {c.body}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section
          className="mt-8 overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-muted/70 to-background shadow-sm"
          data-testid="section-about-story"
        >
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-3" data-testid="about-story-copy">
              <h2 className="font-serif text-2xl font-semibold tracking-tight" data-testid="text-about-story-title">
                Our story
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground" data-testid="text-about-story-body">
                We believe every child deserves consistency\u2014a place where they are known, cared for, and guided.
                From daily routines to school support, we focus on small steps that create big change over time.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground" data-testid="text-about-story-body-2">
                Want to help? You can donate, volunteer, sponsor a child, or partner with us to support education and wellbeing.
              </p>
            </div>

            <div
              className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-md"
              data-testid="card-about-story-image"
            >
              <img
                src={reading1}
                alt="Children reading together"
                className="h-60 w-full object-cover sm:h-72"
                loading="lazy"
                data-testid="img-about-reading"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
