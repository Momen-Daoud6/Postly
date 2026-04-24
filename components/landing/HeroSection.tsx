"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { isLoaded, isSignedIn } = useAuth();

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border/40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,_oklch(0.93_0.06_264),_transparent),radial-gradient(ellipse_60%_40%_at_100%_0%,_oklch(0.96_0.03_200),_transparent)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-30%,_oklch(0.25_0.08_264),_transparent),radial-gradient(ellipse_50%_40%_at_100%_0%,_oklch(0.22_0.04_200),_transparent)]"
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-6"
        >
          <p className="text-sm font-medium text-muted-foreground">Postly</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl md:leading-[1.05]">
            Generate social posts with AI — longer drafts, less guesswork
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground text-pretty sm:text-xl">
            Describe your idea, choose the platform and tone, and get multiple
            rich variations you can edit and publish.
          </p>
          <div className="flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:items-center">
            {!isLoaded ? (
              <div className="h-12 w-full max-w-xs animate-pulse rounded-2xl bg-muted sm:w-40" />
            ) : isSignedIn ? (
              <Link
                href="/dashboard"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "inline-flex h-12 w-full items-center justify-center rounded-2xl text-base sm:w-auto sm:min-w-[200px]",
                )}
              >
                Open dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/auth/sign-up"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "inline-flex h-12 w-full items-center justify-center rounded-2xl text-base sm:w-auto sm:min-w-[160px]",
                  )}
                >
                  Get Started
                </Link>
                <Link
                  href="/auth/sign-in"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "inline-flex h-12 w-full items-center justify-center rounded-2xl text-base sm:w-auto sm:min-w-[160px]",
                  )}
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
