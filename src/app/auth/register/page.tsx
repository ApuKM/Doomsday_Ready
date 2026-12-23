import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Skeleton } from "@heroui/react";
import { FaArrowLeft } from "react-icons/fa6";
import RegisterForm from "@/components/auth/RegisterForm";


export const metadata: Metadata = {
  title: "Create Account | Doomsday Ready",
  description:
    "Create your Doomsday Ready account to track your Marvel watch order and Avengers: Doomsday readiness score.",
};

export default function RegisterPage() {
  return (
    <main className="dark relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 pt-20 pb-12 text-foreground">
      {/* Ambient Marvel-Red & Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/4 h-64 w-64 rounded-full bg-accent/8 blur-[110px]"
      />

      {/* Back to Home Link */}
      <Link
        href="/"
        className="absolute top-5 left-4 z-20 inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-3.5 py-2 text-xs font-medium text-muted backdrop-blur-md transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:top-6 sm:left-8"
      >
        <FaArrowLeft className="h-3 w-3" aria-hidden="true" />
        Back to Home
      </Link>

      {/* Auth Card (`dark` scopes HeroUI controls to dark mode) */}
      <section className="dark relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface/85 p-7 shadow-2xl shadow-black/50 backdrop-blur-md sm:p-8">
        {/* Top Accent Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/70 to-transparent"
        />

        {/* Brand + Heading */}
        <div className="mb-7 flex flex-col items-center text-center">
          <Link
            href="/"
            aria-label="Doomsday Ready home"
            className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background shadow-md transition-all duration-300 hover:border-primary/60 hover:shadow-[0_0_20px_rgba(230,57,70,0.35)]"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 2L20.5 6.8V17.2L12 22L3.5 17.2V6.8L12 2Z"
                stroke="#E63946"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 8H12.5C14.7 8 16.5 9.8 16.5 12C16.5 14.2 14.7 16 12.5 16H9V8Z"
                fill="#E63946"
              />
              <circle cx="12" cy="12" r="1.6" fill="#F5B942" />
            </svg>
          </Link>

          <h1 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
            Create Account
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Join{" "}
            <span className="font-semibold text-foreground">
              Doomsday <span className="text-primary">Ready</span>
            </span>{" "}
            and start tracking your MCU progress.
          </p>
        </div>

        {/* Form with Suspense Fallback (required for useSearchParams) */}
        <Suspense
          fallback={
            <div className="space-y-4">
              <Skeleton
                animationType="none"
                className="h-12 w-full rounded-xl bg-background/70"
              />
              <Skeleton
                animationType="none"
                className="h-11 w-full rounded-lg bg-background/70"
              />
              <Skeleton
                animationType="none"
                className="h-11 w-full rounded-lg bg-background/70"
              />
              <Skeleton
                animationType="none"
                className="h-11 w-full rounded-lg bg-background/70"
              />
              <Skeleton
                animationType="none"
                className="h-11 w-full rounded-lg bg-background/70"
              />
              <Skeleton
                animationType="none"
                className="h-12 w-full rounded-xl bg-background/70"
              />
            </div>
          }
        >
          <RegisterForm />
        </Suspense>
      </section>
    </main>
  );
}
