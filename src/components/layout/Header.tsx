"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { site, nav } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const marker = document.getElementById("header-scroll-marker");
    if (marker && typeof IntersectionObserver !== "undefined") {
      // Next's anchor navigation can scroll a nested wrapper while window.scrollY stays zero.
      const observer = new IntersectionObserver(([entry]) => {
        setScrolled(!entry.isIntersecting);
      });
      observer.observe(marker);
      return () => observer.disconnect();
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled((window.scrollY || 0) > 80);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[9999] transition-colors duration-300",
        open
          ? "text-cream"
          : scrolled
            ? "border-b border-lines bg-cream/95 text-espresso backdrop-blur-md"
            : "text-cream",
      )}
    >
      <Container className="flex items-center justify-between py-5">
        <Link
          href="/"
          aria-label="MS Accountants — home"
          className="shrink-0"
        >
          <Logo
            preload
            sizes="(min-width: 1024px) 208px, (min-width: 768px) 184px, 200px"
            className="w-[12.5rem] md:w-[11.5rem] lg:w-[13rem]"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => {
            const NavLink = item.href === "/client-stories" ? "a" : Link;
            return (
              <NavLink
                key={item.href}
                href={item.href}
                className="link-underline font-sans text-base font-medium"
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.contact.mobileHref}
            className="link-underline hidden text-sm font-medium xl:inline"
            aria-label={`Mobile, second contact, ${site.contact.mobile}`}
          >
            Mobile {site.contact.mobile}
          </a>
          <Button
            href={site.contact.phoneHref}
            variant={scrolled ? "primary" : "secondary"}
            arrow={false}
            className="px-5 py-3 text-base"
          >
            Call {site.contact.phone}
          </Button>
        </div>

        <button
          type="button"
          className="relative z-[10000] inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-cream/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Icon name="menu" />
        </button>
      </Container>

      {open && (
        <div
          id="mobile-menu"
          className="scheme-espresso fixed inset-0 z-[10000] min-h-[100dvh] overflow-y-auto bg-espresso lg:hidden"
        >
          <Container className="flex items-center justify-between py-5">
            <Logo sizes="200px" className="w-[12.5rem]" />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
              <Icon name="close" />
            </button>
          </Container>
          <nav aria-label="Mobile primary" className="flex flex-col gap-7 px-8 pt-14">
            {nav.map((item) => {
              const NavLink = item.href === "/client-stories" ? "a" : Link;
              return (
                <NavLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-4xl"
                >
                  {item.label}
                </NavLink>
              );
            })}
            <Button
              href={site.contact.phoneHref}
              arrow={false}
              className="mt-6 self-start"
              onClick={() => setOpen(false)}
            >
              Call {site.contact.phone}
            </Button>
            <a
              href={site.contact.mobileHref}
              onClick={() => setOpen(false)}
              className="font-sans text-lg"
              aria-label={`Mobile, second contact, ${site.contact.mobile}`}
            >
              Mobile {site.contact.mobile}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
