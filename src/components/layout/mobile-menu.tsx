"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { NAV_ITEMS, CONTACT_INFO } from "@/lib/constants";
import { SOCIAL_LINKS } from "@/data/social-links";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  activeSection,
}: MobileMenuProps) {
  useScrollLock(isOpen);
  const mobileSocialLinks = SOCIAL_LINKS.filter((link) =>
    /instagram/i.test(link.label),
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50" onClick={onClose}>
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="fixed inset-y-0 right-0 flex w-3/5 flex-col overflow-y-auto bg-[var(--color-bg-dark)]/90 text-white backdrop-blur-sm"
          >
            <div className="flex items-center justify-start p-5 md:p-10">
              <button
                onClick={onClose}
                className="flex items-center gap-2 text-xl italic font-serif"
                aria-label="Cerrar menú"
              >
                <ArrowLeft className="w-6 h-6" />
                <span>Menú</span>
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-8 px-5 text-center md:px-10">
              <nav>
                <ul className="flex flex-col items-center gap-6">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "text-4xl md:text-6xl font-display uppercase tracking-wide transition-colors",
                          activeSection === item.href.replace("#", "") ||
                            (item.href === "#inicio" && activeSection === "")
                            ? "text-[var(--color-accent)]"
                            : "text-white hover:text-white/80",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-10 flex flex-col items-center gap-8 text-center">
                <div>
                  <p className="text-[var(--color-accent)] uppercase font-display text-sm tracking-widest mb-2">
                    Redes
                  </p>
                  <div className="flex flex-col gap-1">
                    {mobileSocialLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="font-serif italic text-lg text-white/80 hover:text-white"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[var(--color-accent)] uppercase font-display text-sm tracking-widest mb-2">
                    CONTACTO
                  </p>
                  <p className="font-serif italic text-lg text-white/80">
                    {CONTACT_INFO.phone}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
