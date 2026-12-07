import { Link } from "@tanstack/react-router";
import { ArrowUp, Linkedin, Twitter, Youtube } from "lucide-react";

import { navItems } from "@/data/site";
import { Logo } from "./Logo";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Linkedin },
  { label: "X", href: "https://x.com", icon: Twitter },
  { label: "YouTube", href: "https://www.youtube.com", icon: Youtube },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-paper">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            IoT device intelligence and anomaly management. One structured home for your connected
            devices, sensor records and investigations.
          </p>
          <p className="tech-label mt-8 text-muted-foreground">zensvora.net</p>
        </div>

        <div className="md:col-span-2">
          <p className="tech-label text-muted-foreground">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {navItems.map((n) => (
              <li key={n.hash}>
                <Link to="/" hash={n.hash} className="transition-colors hover:text-signal">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="tech-label text-muted-foreground">Platform</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/product" className="transition-colors hover:text-signal">
                Product &amp; technology
              </Link>
            </li>
            <li>
              <Link to="/" hash="features" className="transition-colors hover:text-signal">
                Capabilities
              </Link>
            </li>
            <li>
              <Link to="/" hash="faq" className="transition-colors hover:text-signal">
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="tech-label text-muted-foreground">Follow us</p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center border border-line transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="tech-label mt-10 inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-signal"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="tech-label mx-auto flex max-w-[1440px] flex-col justify-between gap-2 px-5 py-6 text-muted-foreground md:flex-row md:px-10">
          <span>© {new Date().getFullYear()} Zensvora. All rights reserved.</span>
          <span>Engineering a more connected world</span>
        </div>
      </div>
    </footer>
  );
}
