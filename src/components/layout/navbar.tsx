"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  const activeSection = useActiveSection();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-[var(--color-border)]",
          scrolled
            ? "bg-[var(--color-bg)]/95 backdrop-blur-sm py-5 shadow-sm"
            : "bg-[var(--color-bg)] py-6",
          className,
        )}
      >
        <div className="container-main flex items-center justify-between lg:grid lg:grid-cols-2 lg:items-center">
          <Link
            href="/"
            className="shrink-0 justify-self-start text-[2.3rem] leading-none font-[var(--font-body)] font-semibold tracking-tight text-[var(--color-text)]"
          >
            JOSÉ BOSCÁN
          </Link>

          <nav className="hidden lg:block w-full justify-self-end">
            <ul className="grid w-full grid-cols-4 items-center">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activeSection === item.href.replace("#", "") ||
                  (item.href === "#inicio" && activeSection === "");
                return (
                  <li key={item.href} className="text-center">
                    <a
                      href={item.href}
                      className={cn(
                        "text-[1.5rem] leading-none font-[var(--font-body)] font-medium tracking-tight transition-colors",
                        isActive
                          ? "text-[var(--color-accent)]"
                          : "text-[var(--color-text)] hover:text-[var(--color-text)]/75",
                      )}
                    >
                      {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden p-2 -mr-2 text-[var(--color-text)]"
            aria-label="Abrir menú"
          >
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        activeSection={activeSection || "inicio"}
      />
    </>
  );
}
