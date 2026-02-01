import { CalendarDays, CheckCircle2, Clock, MapPin, Users } from "lucide-react";
import OrphanageNavbar from "@/components/OrphanageNavbar";

const programs = [
  {
    id: "education-support",
    title: "Education Support & Homework Club",
    schedule: "Mon–Fri · 4:00pm–6:00pm",
    location: "Study Hall",
    audience: "Primary & Secondary",
    description:
      "Daily supervised homework time with volunteer tutors, reading practice, and basic computer learning. We help children stay on track with schoolwork and build confidence.",
    highlights: [
      "Homework guidance and revision",
      "Reading & literacy sessions",
      "Exam prep (WAEC/NECO basics)",
    ],
  },
  {
    id: "skills-life",
    title: "Life Skills & Values Program",
    schedule: "Wed · 5:00pm–6:00pm",
    location: "Community Room",
    audience: "All ages",
    description:
      "A weekly session focused on character, responsibility, hygiene, communication and everyday decision-making—supporting children to grow into confident and respectful young adults.",
    highlights: [
      "Personal hygiene & self-care",
      "Communication & confidence building",
      "Mentorship and role modelling",
    ],
  },
  {
    id: "health-checks",
    title: "Health Clinic & Wellness Checks",
    schedule: "1st Saturday · 9:00am–12:00pm",
    location: "Clinic Corner",
    audience: "All ages",
    description:
      "Routine checkups, basic first aid, and health education in partnership with local nurses and caregivers. Includes nutrition monitoring and referral support when needed.",
    highlights: [
      "Basic vitals and checkups",
      "Health talks (malaria prevention, hygiene)",
      "Nutrition monitoring",
    ],
  },
  {
    id: "sports-recreation",
    title: "Sports, Games & Recreation",
    schedule: "Sat · 4:30pm–6:00pm",
    location: "Courtyard",
    audience: "All ages",
    description:
      "Play is essential. We run structured games, football drills, skipping, and group activities that build teamwork, fitness, and joy.",
    highlights: [
      "Football and fitness drills",
      "Teamwork activities",
      "Safe play and supervision",
    ],
  },
  {
    id: "sunday-devotional",
    title: "Sunday Reflection & Community Service",
    schedule: "Sun · 8:30am–10:00am",
    location: "Main Hall",
    audience: "All ages",
    description:
      "A calm weekly reflection time focused on gratitude, kindness and community values. Some weeks include simple service projects like cleaning, planting, or visiting community partners.",
    highlights: [
      "Reflection and gratitude",
      "Community service projects",
      "Group discussions and encouragement",
    ],
  },
];

export default function ProgramsPage() {
  return (
    <div className="min-h-dvh app-bg" data-testid="page-programs">
      <OrphanageNavbar />

      <main className="mx-auto max-w-6xl px-4 py-10" data-testid="main-programs">
        <header className="space-y-3" data-testid="header-programs">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm"
            data-testid="badge-programs"
          >
            <CalendarDays className="h-4 w-4 text-primary" />
            Weekly Schedule
          </div>
          <h1
            className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
            data-testid="text-programs-title"
          >
            Our Programs
          </h1>
          <p
            className="max-w-2xl text-base leading-relaxed text-muted-foreground"
            data-testid="text-programs-subtitle"
          >
            Here are a few structured programs commonly run in Nigerian orphanage homes—focused on
            education, wellbeing, life skills, and community.
          </p>
        </header>

        <section className="mt-8" data-testid="section-programs-list">
          <div className="grid gap-4 lg:grid-cols-2" data-testid="grid-programs">
            {programs.map((p) => (
              <article
                key={p.id}
                className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm app-noise"
                data-testid={`card-program-${p.id}`}
              >
                <div className="absolute inset-0" aria-hidden="true">
                  <div className="absolute -top-20 -right-24 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
                  <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-secondary/12 blur-3xl" />
                </div>

                <div className="relative">
                  <h2
                    className="font-serif text-xl font-semibold tracking-tight"
                    data-testid={`text-program-title-${p.id}`}
                  >
                    {p.title}
                  </h2>

                  <div
                    className="mt-3 grid gap-2 text-sm text-foreground/80 sm:grid-cols-2"
                    data-testid={`grid-program-meta-${p.id}`}
                  >
                    <div className="flex items-center gap-2" data-testid={`row-program-time-${p.id}`}>
                      <span
                        className="grid h-9 w-9 place-items-center rounded-2xl border border-border bg-background/70"
                        data-testid={`icon-program-time-${p.id}`}
                      >
                        <Clock className="h-4 w-4 text-primary" />
                      </span>
                      <div>
                        <div className="text-xs text-muted-foreground" data-testid={`label-time-${p.id}`}>
                          Time
                        </div>
                        <div className="font-medium" data-testid={`text-time-${p.id}`}>
                          {p.schedule}
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-2"
                      data-testid={`row-program-location-${p.id}`}
                    >
                      <span
                        className="grid h-9 w-9 place-items-center rounded-2xl border border-border bg-background/70"
                        data-testid={`icon-program-location-${p.id}`}
                      >
                        <MapPin className="h-4 w-4 text-secondary-foreground/70" />
                      </span>
                      <div>
                        <div
                          className="text-xs text-muted-foreground"
                          data-testid={`label-location-${p.id}`}
                        >
                          Location
                        </div>
                        <div className="font-medium" data-testid={`text-location-${p.id}`}>
                          {p.location}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2" data-testid={`row-program-audience-${p.id}`}>
                      <span
                        className="grid h-9 w-9 place-items-center rounded-2xl border border-border bg-background/70"
                        data-testid={`icon-program-audience-${p.id}`}
                      >
                        <Users className="h-4 w-4 text-foreground/70" />
                      </span>
                      <div>
                        <div
                          className="text-xs text-muted-foreground"
                          data-testid={`label-audience-${p.id}`}
                        >
                          Audience
                        </div>
                        <div className="font-medium" data-testid={`text-audience-${p.id}`}>
                          {p.audience}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p
                    className="mt-4 text-sm leading-relaxed text-muted-foreground"
                    data-testid={`text-program-description-${p.id}`}
                  >
                    {p.description}
                  </p>

                  <div className="mt-5" data-testid={`section-program-highlights-${p.id}`}>
                    <div
                      className="text-xs font-semibold uppercase tracking-wide text-foreground/70"
                      data-testid={`text-highlights-title-${p.id}`}
                    >
                      Highlights
                    </div>
                    <ul className="mt-2 grid gap-2" data-testid={`list-highlights-${p.id}`}>
                      {p.highlights.map((h, idx) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-sm text-foreground/80"
                          data-testid={`row-highlight-${p.id}-${idx}`}
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                          <span data-testid={`text-highlight-${p.id}-${idx}`}>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="mt-10 rounded-3xl border border-border bg-gradient-to-b from-muted/70 to-background p-6 shadow-sm"
          data-testid="section-programs-note"
        >
          <h3
            className="font-serif text-lg font-semibold tracking-tight"
            data-testid="text-programs-note-title"
          >
            Note
          </h3>
          <p className="mt-2 text-sm text-muted-foreground" data-testid="text-programs-note-body">
            Schedules can vary by home and community partners. This page is a sample layout you can
            customize with your exact weekly timetable.
          </p>
        </section>
      </main>
    </div>
  );
}
