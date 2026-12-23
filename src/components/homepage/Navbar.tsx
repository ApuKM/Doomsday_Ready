"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

type Role = "guest" | "user" | "admin";

interface NavItem {
  label: string;
  href: string;
}

const NAV_LINKS: Record<Role, NavItem[]> = {
  guest: [
    { label: "Movies & Shows", href: "/movies" },
    { label: "Watch Order", href: "/watch-order" },
    { label: "Doomsday Guide", href: "/guide" },
  ],
  user: [
    { label: "Movies & Shows", href: "/movies" },
    { label: "Watch Order", href: "/watch-order" },
    { label: "My Watchlist", href: "/watchlist" },
    { label: "Readiness", href: "/dashboard" },
  ],
  admin: [
    { label: "Movies & Shows", href: "/movies" },
    { label: "Watch Order", href: "/watch-order" },
    { label: "Admin Panel", href: "/dashboard/admin" },
    { label: "Manage Titles", href: "/dashboard/admin/titles" },
  ],
};

function isValidRole(role: unknown): role is Role {
  return role === "guest" || role === "user" || role === "admin";
}

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  // Subtle backdrop blur & border elevation on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer automatically on route change
  const menuOpen = menuOpenPath !== null && menuOpenPath === pathname;
  const closeMenu = () => setMenuOpenPath(null);

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const user = session?.user;
  const rawRole = (user as { role?: string } | undefined)?.role;
  const userRole: Role = user
    ? isValidRole(rawRole)
      ? rawRole
      : "user"
    : "guest";

  const links = NAV_LINKS[userRole];

  const firstName =
    user?.name?.trim().split(/\s+/)[0] || user?.email?.split("@")[0] || "Hero";
  const initial = firstName.charAt(0).toUpperCase();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const handleLogOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            setMenuOpenPath(null);
            router.push("/");
            router.refresh();
          },
        },
      });
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "bg-background/90 border-border backdrop-blur-md shadow-lg shadow-black/30"
          : "bg-background border-transparent",
      ].join(" ")}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* ── Brand Logo ── */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
        >
          {/* Custom Geometric Shield / Countdown Emblem */}
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-surface border border-border transition-all duration-300 group-hover:border-primary/60 group-hover:shadow-[0_0_18px_rgba(230,57,70,0.35)]">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:scale-105"
            >
              {/* Outer hexagonal armor frame */}
              <path
                d="M12 2L20.5 6.8V17.2L12 22L3.5 17.2V6.8L12 2Z"
                stroke="#E63946"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Inner chevron / Doomsday 'D' core */}
              <path
                d="M9 8H12.5C14.7 8 16.5 9.8 16.5 12C16.5 14.2 14.7 16 12.5 16H9V8Z"
                fill="#E63946"
              />
              {/* Gold power accent dot */}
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

        {/* ── Desktop Nav Links ── */}
        <div className="flex items-center gap-10">
          <ul className="hidden md:flex items-center gap-1 text-sm font-medium">
            {links.map(({ label, href }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "relative px-3.5 py-2 rounded-md transition-colors duration-200",
                      "after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-transform after:duration-200",
                      active
                        ? "text-foreground after:scale-x-100"
                        : "text-muted hover:text-foreground after:scale-x-0 hover:after:scale-x-100",
                    ].join(" ")}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ── Desktop Auth Area ── */}
          <div className="hidden md:flex items-center gap-3">
            {isPending ? (
              <div
                aria-hidden="true"
                className="h-9 w-24 animate-pulse rounded-md bg-surface border border-border"
              />
            ) : user ? (
              <>
                <Link
                  href={
                    userRole === "admin" ? "/dashboard/admin" : "/dashboard"
                  }
                  className="flex items-center gap-2.5 rounded-full bg-surface border border-border py-1 pl-1.5 pr-3.5 text-sm text-foreground transition-colors hover:border-accent/60"
                >
                  <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-accent">
                    {initial}
                    <span
                      title="Online"
                      className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-success ring-2 ring-surface"
                    />
                  </span>
                  <span className="max-w-28 truncate font-medium">
                    {firstName}
                  </span>
                </Link>

                <Button
                  variant="danger-soft"
                  size="sm"
                  isDisabled={isSigningOut}
                  onClick={handleLogOut}
                  className="border border-border bg-surface text-muted hover:text-foreground hover:border-primary/50 text-sm font-medium transition-colors"
                >
                  {isSigningOut ? "Signing out..." : "Sign Out"}
                </Button>
              </>
            ) : (
              <Link
                href="/auth/login"
                className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-foreground transition-all duration-200 hover:bg-primary/90 hover:shadow-[0_0_24px_rgba(230,57,70,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Login
              </Link>
            )}
          </div>
        </div>

        {/* ── Mobile Hamburger ── */}
        <button
          type="button"
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-md border border-transparent hover:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          onClick={() => setMenuOpenPath(menuOpen ? null : pathname)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={[
              "block h-0.5 w-5 bg-foreground rounded-full transition-all duration-300",
              menuOpen ? "rotate-45 translate-y-2" : "",
            ].join(" ")}
          />
          <span
            className={[
              "block h-0.5 w-5 bg-foreground rounded-full transition-all duration-300",
              menuOpen ? "opacity-0 scale-x-0" : "",
            ].join(" ")}
          />
          <span
            className={[
              "block h-0.5 w-5 bg-foreground rounded-full transition-all duration-300",
              menuOpen ? "-rotate-45 -translate-y-2" : "",
            ].join(" ")}
          />
        </button>
      </nav>

      {/* ── Mobile Menu Drawer ── */}
      <div
        id="mobile-menu"
        className={[
          "md:hidden overflow-hidden transition-all duration-300 bg-surface border-t border-border",
          menuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <ul className="flex flex-col px-4 py-3 gap-1">
          {links.map(({ label, href }) => {
            const active = isActive(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150",
                    active
                      ? "bg-primary/15 text-foreground border-l-2 border-primary"
                      : "text-muted hover:text-foreground hover:bg-background/60",
                  ].join(" ")}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-2.5 px-4 pb-4 pt-2 border-t border-border">
          {isPending ? (
            <div
              aria-hidden="true"
              className="h-9 w-full animate-pulse rounded-md bg-background"
            />
          ) : user ? (
            <>
              <Link
                href={userRole === "admin" ? "/dashboard/admin" : "/dashboard"}
                className="flex items-center gap-2.5 rounded-lg bg-background/60 px-3 py-2 text-sm text-foreground"
              >
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-accent">
                  {initial}
                  <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-success ring-2 ring-background" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium">
                    {user.name || firstName}
                  </p>
                  {user.email && (
                    <p className="truncate text-xs text-muted">{user.email}</p>
                  )}
                </div>
              </Link>

              <Button
                variant="danger-soft"
                size="sm"
                isDisabled={isSigningOut}
                onClick={handleLogOut}
                className="w-full border border-border bg-background text-muted hover:text-foreground"
              >
                {isSigningOut ? "Signing out..." : "Sign Out"}
              </Button>
            </>
          ) : (
            <Link
              href="/auth/login"
              className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary text-sm font-semibold text-foreground transition-colors hover:bg-primary/90"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
