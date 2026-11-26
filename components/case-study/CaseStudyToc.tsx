"use client";

import { useEffect, useState } from "react";
import { ArrowUp, ChevronDown, List } from "lucide-react";
import type { CaseStudyTocItem } from "@/data/case-studies";

interface CaseStudyTocProps {
  items: readonly CaseStudyTocItem[];
  projectName: string;
}

export function CaseStudyToc({ items, projectName }: CaseStudyTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (items.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleMap = new Map<string, IntersectionObserverEntry>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (visibleMap.size > 0) {
          const topMost = Array.from(visibleMap.values()).sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          )[0];
          if (topMost?.target.id) {
            setActiveId(topMost.target.id);
          }
        }
      },
      {
        rootMargin: "-96px 0px -58% 0px",
        threshold: [0, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <>
      {/* Índice compacto en móvil y tablet */}
      <div className="mb-8 lg:hidden">
        <div className="rounded-xl border border-white/[0.09] bg-surface">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="case-study-mobile-toc"
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <List
                className="h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span className="truncate text-xs font-medium text-ink-primary">
                Índice ·{" "}
                <span className="text-ink-secondary">
                  {activeItem?.label ?? "Secciones"}
                </span>
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                mobileOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {mobileOpen ? (
            <nav
              id="case-study-mobile-toc"
              aria-label={`Índice de contenidos de ${projectName}`}
              className="border-t border-white/[0.07] px-3 py-3"
            >
              <ol className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {items.map((item, index) => {
                  const isActive = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => {
                          setActiveId(item.id);
                          setMobileOpen(false);
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs transition-colors ${
                          isActive
                            ? "bg-accent/12 font-medium text-ink-primary"
                            : "text-ink-secondary hover:bg-white/[0.04] hover:text-ink-primary"
                        }`}
                      >
                        <span className="font-mono text-[10px] text-accent/80">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          ) : null}
        </div>
      </div>

      {/* Índice sticky en escritorio */}
      <aside
        aria-label="Índice lateral de secciones"
        className="hidden lg:sticky lg:top-24 lg:block"
      >
        <div className="rounded-xl border border-white/[0.08] bg-surface/90 p-5">
          <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
            <p className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              Contenido
            </p>
            <span className="font-mono text-[10px] text-accent">
              {items.length} secciones
            </span>
          </div>

          <nav aria-label={`Índice de contenidos de ${projectName}`}>
            <ol className="space-y-1">
              {items.map((item, index) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`group flex items-center gap-2.5 rounded-md border-l-2 py-1.5 pr-2.5 pl-3 text-xs transition-colors duration-200 ${
                        isActive
                          ? "border-accent bg-accent/10 font-medium text-ink-primary"
                          : "border-transparent text-ink-secondary hover:border-white/20 hover:bg-white/[0.03] hover:text-ink-primary"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] ${
                          isActive
                            ? "text-accent"
                            : "text-ink-muted group-hover:text-ink-secondary"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-4 border-t border-white/[0.07] pt-3">
            <a
              href="#contenido-principal"
              className="inline-flex min-h-6 items-center gap-1.5 rounded py-1 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink-primary focus-visible:text-ink-primary"
            >
              <ArrowUp className="h-3 w-3 text-accent" aria-hidden="true" />
              <span>Subir al encabezado</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
