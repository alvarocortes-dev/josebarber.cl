"use client";

import { useState } from "react";
import { Globe, Linkedin, Mail, Instagram } from "lucide-react";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText("alvaro.cortes.dev@outlook.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="bg-[var(--color-bg-dark)] text-white py-6 lg:py-8">
      <div className="container-main">
        <div className="py-6 flex flex-col lg:flex-row justify-between lg:items-center gap-6 lg:gap-4 text-s text-[var(--color-muted)] uppercase tracking-wider">
          <div className="flex pl-4 pr-4 items-center justify-between w-full lg:w-auto gap-2">
            <div className="flex flex-col text-left min-[465px]:block">
              <span>JOSÉ BOSCÁN - BARBERO </span>
              <span className="min-[465px]:inline">PROFESIONAL - 2026</span>
            </div>
            <a
              href="https://www.instagram.com/donjoseb/"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
              aria-label="Instagram José Boscán"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>

          <div className="flex pl-4 pr-4 items-center justify-between w-full lg:w-auto gap-3">
            <div className="flex flex-col text-left min-[465px]:block">
              <span>DESARROLLADO POR </span>
              <span className="min-[465px]:inline">
                ALVARO &quot;PELUSA&quot; CORTÉS
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://www.alvarocortes.cl/"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
                aria-label="Sitio web"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/alvarocortesopazo/"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <span className="relative flex items-center">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
                  aria-label="Copiar correo"
                >
                  <Mail className="w-4 h-4" />
                </button>
                {copied && (
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-full bg-[var(--color-bg)] px-3 py-1 text-[10px] text-[var(--color-text)] shadow-lg normal-case">
                    Correo copiado
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
