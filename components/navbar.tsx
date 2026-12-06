"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation, socialLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 transition-all duration-300",

        scrolled &&
          !open &&
          "border-b border-border/80 bg-background/95 backdrop-blur-xl",

        open &&
          "border-b border-border bg-background"
      )}
    >
      <nav
        className="container-shell flex h-18 items-center justify-between"
        aria-label="Navegação principal"
      >
        {/* LOGO */}
        <Link
          href="/#inicio"
          className="relative z-[70] text-xl font-semibold tracking-[-0.05em]"
          aria-label="Ravi Mariani — início"
          onClick={() => setOpen(false)}
        >
          RM
          <span className="text-accent">.</span>

          <span className="ml-3 hidden border-l border-border pl-3 text-xs font-medium tracking-normal text-muted-foreground sm:inline">
            Ravi Mariani
          </span>
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href.startsWith("#") ? `/${item.href}` : item.href}
              aria-current={pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "") ? "page" : undefined}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* AÇÕES */}
        <div className="relative z-[70] flex items-center gap-1">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
          >
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub de Ravi Mariani"
            >
              <Code2 aria-hidden="true" />
            </a>
          </Button>

          <ThemeToggle />

          <Button
            variant="ghost"
            size="icon"
            className="border border-border bg-surface shadow-sm hover:bg-surface-hover lg:hidden"
            ref={menuButton}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </Button>
        </div>

        <button
          type="button"
          aria-label="Fechar menu"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className={cn("fixed inset-x-0 bottom-0 top-18 z-30 bg-background/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 pointer-events-none lg:hidden", open && "pointer-events-auto opacity-100")}
        />

        <div id="mobile-menu" className={cn("fixed inset-x-0 top-18 z-40 -translate-y-[calc(100%+5rem)] border-b border-border bg-background px-5 shadow-2xl transition-transform duration-300 lg:hidden", open && "translate-y-0")} aria-hidden={!open} inert={!open}>
          <div className="flex flex-col border-t border-border">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                aria-current={pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "") ? "page" : undefined}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="group flex min-h-16 items-center justify-between border-b border-border text-xl font-medium"
              >
                <span>
                  <span className="mr-4 font-mono text-xs text-accent">
                    0{index + 1}
                  </span>

                  {item.label}
                </span>

                <span
                  aria-hidden="true"
                  className="text-muted-foreground transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
