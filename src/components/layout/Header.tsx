"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/layout/BrandMark";
import { contacts } from "@/data/contacts";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/cn";

const links = navigation;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeButton = menuRef.current?.querySelector<HTMLElement>("[data-close-menu]");
    closeButton?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key !== "Tab" || !menuRef.current) return;
      const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    document.body.style.overflow = "";
  }

  function goTo(href: string) {
    closeMenu();
    router.push(href);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-graphite/10 bg-ivory">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[4.5rem] lg:px-10 xl:px-14">
        <BrandMark />
        <nav className="hidden items-center gap-x-3 min-[1180px]:flex xl:gap-x-5" aria-label="Основное меню">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={cn(
                "text-[11px] tracking-[0.06em] uppercase whitespace-nowrap transition-colors duration-300 xl:tracking-[0.08em]",
                isActive(pathname, link.href) ? "text-oak" : "text-graphite hover:text-oak",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center text-graphite min-[1180px]:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden="true" size={22} strokeWidth={1.25} />
          <span className="sr-only">Открыть меню</span>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
          className="fixed inset-0 z-[100] flex animate-[menu-fade_0.25s_ease] flex-col bg-ivory min-[1180px]:hidden"
        >
          <div className="flex h-16 shrink-0 items-center justify-between px-5 sm:px-8">
            <button type="button" className="text-left" onClick={() => goTo("/")}>
              <span className="text-[13px] font-medium tracking-[0.28em] text-graphite uppercase sm:text-sm">
                DARINA HARD
              </span>
            </button>
            <button
              type="button"
              data-close-menu
              className="inline-flex h-11 w-11 items-center justify-center"
              onClick={closeMenu}
            >
              <X aria-hidden="true" size={22} strokeWidth={1.25} />
              <span className="sr-only">Закрыть меню</span>
            </button>
          </div>
          <nav
            className="menu-scroll flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-5 pb-10 sm:px-8"
            aria-label="Мобильное меню"
          >
            {links.map((link, index) => (
              <button
                key={link.href}
                type="button"
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className="group flex w-full items-baseline gap-4 border-b border-graphite/10 py-3 text-left"
                onClick={() => goTo(link.href)}
              >
                <span className="w-8 shrink-0 font-display text-sm text-oak">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display text-[clamp(1.35rem,6.5vw,2.4rem)] leading-[1.1] font-light",
                    isActive(pathname, link.href) ? "text-oak" : "text-graphite",
                  )}
                >
                  {link.label}
                </span>
              </button>
            ))}
          </nav>
          <p className="shrink-0 px-5 pb-8 text-sm text-taupe sm:px-8">{contacts.email}</p>
        </div>
      ) : null}
    </header>
  );
}
