import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Globe,
  Layers,
  Lock,
  Pencil,
  Share2,
  Sparkles,
  Zap,
} from "lucide-react";
import { LandingNav } from "@/components/landing/LandingNav";
import { HeroSection } from "@/components/landing/HeroSection";
import { LandingFaq } from "@/components/landing/LandingFaq";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Multiple Variations",
    description:
      "Generate several distinct posts in one run so you can pick the best angle.",
    icon: Layers,
  },
  {
    title: "Platform Optimization",
    description:
      "Tailored for Instagram, LinkedIn, X, and Facebook with tone control.",
    icon: Share2,
  },
  {
    title: "Live Editing",
    description:
      "Refine any variation inline with live character counts before you ship.",
    icon: Pencil,
  },
  {
    title: "One Click Copy",
    description:
      "Copy a single card or the full set — with clear confirmation toasts.",
    icon: Copy,
  },
];

const steps = [
  {
    step: "01",
    title: "Describe the post",
    body: "Share your goal, audience, dates, and CTA. Use your own words or try a built-in example idea in the dashboard.",
  },
  {
    step: "02",
    title: "Tune platform & voice",
    body: "Pick the network, tone, output language, and how many variations you want — Postly aligns length and style to each.",
  },
  {
    step: "03",
    title: "Edit, improve, ship",
    body: "Refine any card inline, run Improve actions on one variation, or regenerate — then copy one post or the full set.",
  },
];

const benefits = [
  "Longer, publication-ready drafts instead of generic one-liners",
  "Secure Groq calls through a server route — API key stays off the client",
  "Clerk-powered sign-in with a focused dashboard layout",
  "Dark mode, mobile-friendly tabs, and sticky actions where it matters",
  "Local drafts and recent history so you can iterate without losing work",
];

const useCases = [
  {
    title: "Founders & marketers",
    text: "Ship launch posts, hiring updates, and thought leadership without staring at a blank doc.",
  },
  {
    title: "Agencies & freelancers",
    text: "Produce client-ready options fast, then tweak tone per brand before delivery.",
  },
  {
    title: "Creators & community",
    text: "Turn a single idea into several hooks and angles for the same week of content.",
  },
];

const stack = [
  { label: "Next.js", detail: "App Router" },
  { label: "Clerk", detail: "Auth" },
  { label: "Groq", detail: "Inference" },
  { label: "Tailwind", detail: "UI" },
];

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <LandingNav />
      <HeroSection />

      {/* Trust strip */}
      <section
        aria-label="Tech stack"
        className="border-b border-border/40 bg-muted/30 py-6 dark:bg-muted/15"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-4 sm:flex-row sm:px-6 md:px-8">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Built with
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {stack.map((s) => (
              <span
                key={s.label}
                className="text-sm text-foreground/90"
              >
                <span className="font-semibold">{s.label}</span>
                <span className="text-muted-foreground"> · {s.detail}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        id="features"
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:px-8 md:py-24"
      >
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-primary">Features</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Built for fast social workflows
          </h2>
          <p className="mt-3 text-muted-foreground">
            Postly pairs auth, longer-form AI drafts, and a dashboard that feels
            like a real product — not a class demo.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, description, icon: Icon }) => (
            <Card
              key={title}
              className="group rounded-2xl border-border/60 bg-card/80 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardContent className="flex flex-col gap-4 p-6">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-muted/80 text-foreground ring-1 ring-border/60 transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-medium tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-12 text-center text-sm text-muted-foreground">
          Ready to try it?{" "}
          <Link
            href="/auth/sign-up"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Create a free account
          </Link>{" "}
          or{" "}
          <Link
            href="/auth/sign-in"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            sign in
          </Link>
          .
        </p>
      </section>

      <Separator className="mx-auto max-w-6xl opacity-50" />

      {/* How it works */}
      <section
        id="how-it-works"
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:px-8 md:py-24"
      >
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-primary">How it works</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            From idea to publish-ready copy in three steps
          </h2>
          <p className="mt-3 text-muted-foreground">
            No complex setup — sign in, open the generator, and start with a
            sentence or an example prompt.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.step}
              className="relative rounded-2xl border border-border/60 bg-gradient-to-b from-card to-muted/20 p-6 shadow-sm"
            >
              <span className="font-mono text-xs font-semibold tracking-widest text-muted-foreground">
                {s.step}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits + highlights */}
      <section className="border-y border-border/40 bg-muted/25 py-16 dark:bg-muted/10 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2 md:px-8 md:gap-16">
          <div>
            <p className="text-sm font-medium text-primary">Why Postly</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              A generator that respects how you actually work
            </h2>
            <p className="mt-4 text-muted-foreground">
              The dashboard is split for focus: inputs on one side, results on
              the other. On small screens, tabs keep the flow tight so you are
              never lost in a wall of settings.
            </p>
            <ul className="mt-8 space-y-3">
              {benefits.map((line) => (
                <li key={line} className="flex gap-3 text-sm">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="size-3" aria-hidden />
                  </span>
                  <span className="text-foreground/90">{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4">
            <Card className="rounded-2xl border-border/60 bg-card/90 shadow-sm">
              <CardContent className="flex gap-4 p-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Globe className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">
                    Multi-language output
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Pick the language your audience reads — generation and
                    per-card rewrites follow it consistently.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-border/60 bg-card/90 shadow-sm">
              <CardContent className="flex gap-4 p-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Lock className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">
                    Protected workspace
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    The generator lives behind authentication so your workspace
                    stays yours — not a public playground.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-border/60 bg-card/90 shadow-sm">
              <CardContent className="flex gap-4 p-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Zap className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">
                    Fast iteration loop
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Regenerate the full set or rewrite a single card — shorten,
                    expand, sharpen tone, or spin a fresh angle without losing
                    the rest.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section
        id="use-cases"
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:px-8 md:py-24"
      >
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-primary">Use cases</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Who Postly is for
          </h2>
          <p className="mt-3 text-muted-foreground">
            Whether you post daily or batch content for the week, the same flow
            applies: brief → generate → refine.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {useCases.map((u) => (
            <Card
              key={u.title}
              className="rounded-2xl border-border/60 bg-card/80 shadow-sm"
            >
              <CardContent className="p-6">
                <h3 className="font-semibold tracking-tight">{u.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {u.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 md:px-8 md:pb-24"
      >
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-medium text-primary">FAQ</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Common questions
          </h2>
          <p className="mt-3 text-muted-foreground">
            Quick answers about how this MVP behaves. For production, you would
            extend this with billing, teams, and analytics.
          </p>
        </div>
        <div className="max-w-3xl">
          <LandingFaq />
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border/40 bg-gradient-to-br from-muted/40 via-background to-muted/30 py-16 dark:from-muted/20 dark:via-background dark:to-muted/10 md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center sm:px-6 md:px-8">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-border/50">
            <Sparkles className="size-7" aria-hidden />
          </span>
          <h2 className="max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
            Start drafting with Postly today
          </h2>
          <p className="max-w-lg text-sm text-muted-foreground sm:text-base">
            Sign up free, connect your keys, and go from outline to several
            strong posts in one session.
          </p>
          <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/auth/sign-up"
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-8",
              )}
            >
              Get started
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/auth/sign-in"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "inline-flex h-12 items-center justify-center rounded-2xl px-8",
              )}
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>

      <footer className="mt-auto border-t border-border/60 py-10 text-center">
        <p className="text-xs text-muted-foreground">
          Postly — graduation MVP · Not affiliated with any social platform.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          <Link href="#features" className="underline-offset-4 hover:underline">
            Features
          </Link>
          {" · "}
          <Link
            href="#how-it-works"
            className="underline-offset-4 hover:underline"
          >
            How it works
          </Link>
          {" · "}
          <Link href="#faq" className="underline-offset-4 hover:underline">
            FAQ
          </Link>
        </p>
      </footer>
    </div>
  );
}
