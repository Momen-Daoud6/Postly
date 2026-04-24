import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col items-center justify-center px-4 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_oklch(0.92_0.05_264)_0%,_transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,_oklch(0.28_0.08_264)_0%,_transparent_50%)]"
      />
      <Link
        href="/"
        className="absolute left-4 top-4 text-sm font-semibold tracking-tight text-foreground hover:underline sm:left-8 sm:top-6"
      >
        Postly
      </Link>
      <SignUp
        appearance={{
          elements: {
            card: "rounded-2xl shadow-lg border border-border/80",
            headerTitle: "text-foreground",
            headerSubtitle: "text-muted-foreground",
          },
        }}
        signInUrl="/auth/sign-in"
      />
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/auth/sign-in"
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
