import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navItems } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (!enabled) return;
    const els = navItems
      .map((n) => document.getElementById(n.hash))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onHome = pathname === "/";
  const active = useActiveSection(onHome);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "bg-paper/85 backdrop-blur-md border-b border-line" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link to="/" hash="home" aria-label="Zensvora home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = onHome && active === item.hash;
            return (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                className={cn(
                  "relative py-2 text-sm transition-colors hover:text-ink",
                  isActive ? "text-ink" : "text-ink/60",
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {/* <Link
            to="/product"
            className={cn(
              "tech-label flex items-center gap-2 px-3 py-2 transition-colors hover:text-signal",
              pathname === "/product" ? "text-signal" : "text-ink",
            )}
          >
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-signal" />
            Product
          </Link> */}
          <Button asChild variant="ink" size="sm">
            <Link to="/product">
              Explore Sentinel <ArrowUpRight />
            </Link>
          </Button>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <motion.div
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-signal"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-ink text-ink-foreground lg:hidden"
          >
            <div className="tech-grid-dark flex h-full flex-col px-6 pb-28 pt-8">
              <p className="tech-label text-ink-foreground/50">Navigation</p>
              <ul className="mt-6 space-y-1">
                {[
                  ...navItems.map((n) => ({ ...n, product: false })),
                  { label: "Product", hash: "", product: true },
                ].map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    {item.product ? (
                      <Link
                        to="/product"
                        onClick={() => setOpen(false)}
                        className="flex items-baseline gap-4 py-2 font-display text-4xl font-semibold uppercase tracking-tight"
                      >
                        <span className="font-mono text-xs text-signal">0{i + 1}</span>
                        {item.label}
                      </Link>
                    ) : (
                      <Link
                        to="/"
                        hash={item.hash}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline gap-4 py-2 font-display text-4xl font-semibold uppercase tracking-tight"
                      >
                        <span className="font-mono text-xs text-signal">0{i + 1}</span>
                        {item.label}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
              <Button asChild variant="signal" size="lg" className="mt-auto w-full">
                <Link to="/product" onClick={() => setOpen(false)}>
                  Explore Sentinel <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
