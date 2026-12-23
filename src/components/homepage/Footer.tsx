import Link from "next/link";
import type { IconType } from "react-icons";
import { FaDiscord, FaGithub, FaXTwitter, FaYoutube } from "react-icons/fa6";

interface FooterLink {
  label: string;
  href: string;
}

interface SocialItem {
  label: string;
  href: string;
  icon: IconType;
}

const FOOTER_SECTIONS: { id: string; title: string; links: FooterLink[] }[] = [
  {
    id: "footer-explore",
    title: "Explore",
    links: [
      { label: "Movies & Shows", href: "/movies" },
      { label: "Watch Order", href: "/watch-order" },
      { label: "Doomsday Guide", href: "/guide" },
      { label: "Essential Picks", href: "/guide/essentials" },
    ],
  },
  {
    id: "footer-tracker",
    title: "Tracker",
    links: [
      { label: "My Watchlist", href: "/watchlist" },
      { label: "Readiness Score", href: "/dashboard/user" },
      { label: "Login / Sign Up", href: "/auth/login" },
    ],
  },
  {
    id: "footer-project",
    title: "Resources",
    links: [
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const SOCIALS: SocialItem[] = [
  { label: "X (Twitter)", href: "https://x.com", icon: FaXTwitter },
  { label: "YouTube", href: "https://youtube.com", icon: FaYoutube },
  { label: "Discord", href: "https://discord.com", icon: FaDiscord },
  { label: "GitHub", href: "https://github.com", icon: FaGithub },
];

async function getRenderedAt() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getRenderedAt();

  return (
    <footer className="relative bg-background border-t border-border text-muted">
      {/* Subtle Marvel-red top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent"
      />

      {/* ── Main Content Grid ── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* ── Brand Column ── */}
          <div className="flex flex-col gap-4 lg:col-span-5 max-w-sm">
            <Link
              href="/"
              aria-label="Doomsday Ready home"
              className="group inline-flex w-fit items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface border border-border transition-all duration-300 group-hover:border-primary/60 group-hover:shadow-[0_0_18px_rgba(230,57,70,0.3)]">
                <svg
                  width="22"
                  height="22"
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
              </span>

              <span className="flex flex-col leading-none">
                <span className="text-[1.05rem] font-black tracking-wider text-foreground uppercase">
                  Doomsday
                  <span className="text-primary ml-1">Ready</span>
                </span>
                <span className="text-[0.65rem] font-semibold tracking-[0.2em] text-accent uppercase mt-0.5">
                  MCU Tracker
                </span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-muted">
              Track every essential Marvel movie and series, follow curated
              watch orders, and measure your readiness before{" "}
              <span className="text-foreground font-medium">
                Avengers: Doomsday
              </span>
              .
            </p>

            {/* Status / Readiness Pill */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-surface border border-border px-3 py-1 text-xs text-muted">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-success"
              />
              <span>Multiverse Saga timeline up to date</span>
            </div>
          </div>

          {/* ── Navigation Columns ── */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_SECTIONS.map((section) => (
              <nav
                key={section.id}
                aria-labelledby={section.id}
                className="flex flex-col gap-3.5"
              >
                <h3
                  id={section.id}
                  className="text-xs font-bold tracking-widest text-accent uppercase"
                >
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {section.links.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-sm text-muted hover:text-foreground transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-border bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Social Links */}
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface border border-border text-muted hover:text-foreground hover:border-primary/60 hover:bg-primary/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Copyright & Legal */}
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1 text-xs text-muted">
              <span>© {year} Doomsday Ready. All rights reserved.</span>
              <div className="flex items-center gap-3">
                <Link
                  href="/terms"
                  className="hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  Terms
                </Link>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <Link
                  href="/privacy"
                  className="hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  Privacy
                </Link>
              </div>
            </div>
          </div>

          {/* Unofficial Fan-Project Disclaimer */}
          <p className="text-center sm:text-left text-[0.72rem] leading-relaxed text-muted/70 border-t border-border/60 pt-4">
            Doomsday Ready is an unofficial fan-built tracker and is not
            affiliated with, endorsed by, or connected to Marvel Studios or The
            Walt Disney Company. All Marvel characters, titles, and trademarks
            belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
