import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  GraduationCap,
  HeartHandshake,
  Home,
  Info,
  Menu,
  Phone,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

export default function OrphanageNavbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  const navItems: NavItem[] = useMemo(
    () => [
      { label: "Home", href: "/", icon: Home },
      { label: "About", href: "/about", icon: Info },
      { label: "Programs", href: "/programs", icon: GraduationCap },
      { label: "Our Children", href: "/children", icon: Users },
      { label: "Adopt", href: "/adopt", icon: HeartHandshake },
      { label: "Contact", href: "/contact", icon: Phone },
    ],
    [],
  );

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="sticky top-0 z-50 border-b border-border/70 bg-background/60 backdrop-blur-xl"
      data-testid="nav-header"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-transparent"
        aria-hidden="true"
        data-testid="bg-nav-glow"
      />
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link
            href="/"
            className="group flex items-center gap-2"
            data-testid="link-brand"
            aria-label="Go to homepage"
          >
            <span
              className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary/18 via-secondary/12 to-accent/30 shadow-sm ring-1 ring-border app-noise"
              data-testid="img-logo"
            >
              <span
                className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-sm"
                data-testid="img-logo-inner"
              >
                <HeartHandshake className="h-4 w-4" />
              </span>
            </span>
            <div className="leading-tight">
              <div
                className="font-serif text-[15px] font-semibold tracking-tight"
                data-testid="text-brand-name"
              >
                Hope Haven Nigeria
              </div>
              <div
                className="hidden text-xs text-muted-foreground sm:block"
                data-testid="text-brand-tagline"
              >
                Orphanage & Care Home
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" data-testid="nav-desktop">
            {navItems.map((item) => {
              const active = location === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition",
                    "hover:bg-muted/70 hover:text-foreground",
                    "hover:shadow-sm",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active && "bg-muted text-foreground shadow-sm",
                  )}
                  data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  aria-current={active ? "page" : undefined}
                >
                  <span
                    className={cn(
                      "grid h-7 w-7 place-items-center rounded-full ring-1 ring-border/70 transition",
                      "bg-background/70",
                      "group-hover:bg-background group-hover:ring-border",
                      active && "bg-background ring-border",
                    )}
                    data-testid={`badge-nav-icon-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4 text-foreground/60 group-hover:text-foreground" />
                  </span>
                  <span data-testid={`text-nav-label-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>{item.label}</span>

                  {active && (
                    <span
                      className="pointer-events-none absolute inset-x-2 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-transparent via-primary/80 to-transparent"
                      aria-hidden="true"
                      data-testid={`indicator-nav-active-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/donate"
              className="hidden sm:block"
              data-testid="link-donate"
            >
              <Button
                size="sm"
                className={cn(
                  "rounded-full shadow-sm",
                  "bg-gradient-to-b from-primary to-primary/90",
                  "hover:from-primary/95 hover:to-primary",
                )}
                data-testid="button-donate"
              >
                Donate
              </Button>
            </Link>

            <Button
              variant="outline"
              size="icon"
              className="md:hidden rounded-full"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              data-testid="button-menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "md:hidden overflow-hidden border-t border-border/60 bg-background/80 backdrop-blur-xl",
          open ? "max-h-[420px]" : "max-h-0",
          "transition-[max-height] duration-300 ease-out",
        )}
        data-testid="nav-mobile"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-full h-10 bg-gradient-to-b from-background/40 to-transparent"
          aria-hidden="true"
          data-testid="bg-nav-mobile-glow"
        />
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="grid gap-1">
            {navItems.map((item) => {
              const active = location === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition",
                    "hover:bg-muted/70",
                    active && "bg-muted shadow-sm",
                  )}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  aria-current={active ? "page" : undefined}
                >
                  <span
                    className={cn(
                      "grid h-9 w-9 place-items-center rounded-xl ring-1 ring-border/80",
                      "bg-gradient-to-br from-muted via-background to-muted",
                    )}
                    data-testid={`icon-mobile-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <Icon className="h-4 w-4 text-foreground/70" />
                  </span>
                  <span className="flex-1">{item.label}</span>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      active ? "bg-primary" : "bg-transparent",
                    )}
                    data-testid={`status-active-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}

            <div className="mt-2 grid gap-2">
              <Link href="/donate" data-testid="link-mobile-donate">
                <Button
                  className={cn(
                    "w-full rounded-2xl shadow-sm",
                    "bg-gradient-to-b from-primary to-primary/90",
                    "hover:from-primary/95 hover:to-primary",
                  )}
                  data-testid="button-mobile-donate"
                >
                  Donate to Support
                </Button>
              </Link>
              <a
                href="#volunteer"
                className="w-full"
                data-testid="link-mobile-volunteer"
              >
                <Button
                  variant="outline"
                  className="w-full rounded-2xl"
                  data-testid="button-mobile-volunteer"
                >
                  Volunteer
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
