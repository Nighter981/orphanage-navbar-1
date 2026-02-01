import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import OrphanageNavbar from "@/components/OrphanageNavbar";

export default function AboutPage() {
  return (
    <div className="min-h-dvh app-bg" data-testid="page-about">
      <OrphanageNavbar />

      <main className="mx-auto max-w-6xl px-4 py-10" data-testid="main-about">
        <header className="space-y-3" data-testid="header-about">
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
            Hope Haven Nigeria exists to provide safety, stability, education and loving guidance to
            children who need it most.
          </p>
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
                <div className="flex items-start gap-3" data-testid={`row-about-${c.id}`}
                >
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
      </main>
    </div>
  );
}
