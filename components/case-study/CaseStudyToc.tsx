"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronDown, List, X } from "lucide-react";
import type { CaseStudyTocItem } from "@/data/case-studies";

interface CaseStudyTocProps {
  items: readonly CaseStudyTocItem[];
  projectName: string;
}

export function CaseStudyToc({ items, projectName }: CaseStudyTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showFloatingControls, setShowFloatingControls] = useState(false);
  const [floatingOpen, setFloatingOpen] = useState(false);

  const inlineContainerRef = useRef<HTMLDivElement>(null);
  const inlineTriggerRef = useRef<HTMLButtonElement>(null);
  const floatingContainerRef = useRef<HTMLDivElement>(null);
  const floatingTriggerRef = useRef<HTMLButtonElement>(null);

  // Seguimiento de la sección activa mediante IntersectionObserver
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

  // Mostrar controles discretos móviles solo después de superar el índice superior
  useEffect(() => {
    const inlineEl = inlineContainerRef.current;
    if (!inlineEl) return;

    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const rect = inlineEl.getBoundingClientRect();
      if (rect.height === 0) {
        setShowFloatingControls(false);
        setFloatingOpen(false);
        return;
      }

      const passedTopToc = rect.bottom < 64;
      setShowFloatingControls(passedTopToc);
      if (passedTopToc) {
        setMobileOpen(false);
      } else {
        setFloatingOpen(false);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateVisibility);
      }
    };

    updateVisibility();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  // Cierre accesible por Escape, clic externo y cambio a viewport de escritorio
  useEffect(() => {
    if (!mobileOpen && !floatingOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      if (floatingOpen) {
        event.preventDefault();
        setFloatingOpen(false);
        floatingTriggerRef.current?.focus();
      } else if (mobileOpen) {
        event.preventDefault();
        setMobileOpen(false);
        inlineTriggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;

      if (
        mobileOpen &&
        inlineContainerRef.current &&
        !inlineContainerRef.current.contains(event.target)
      ) {
        setMobileOpen(false);
      }

      if (
        floatingOpen &&
        floatingContainerRef.current &&
        !floatingContainerRef.current.contains(event.target)
      ) {
        setFloatingOpen(false);
      }
    }

    const desktopMediaQuery = window.matchMedia("(min-width: 1024px)");
    function handleDesktopMediaChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setMobileOpen(false);
        setFloatingOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktopMediaQuery.addEventListener("change", handleDesktopMediaChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktopMediaQuery.removeEventListener("change", handleDesktopMediaChange);
    };
  }, [mobileOpen, floatingOpen]);

  const handleScrollToTop = useCallback(() => {
    setFloatingOpen(false);
    setMobileOpen(false);
    setShowFloatingControls(false);
    if (items[0]?.id) {
      setActiveId(items[0].id);
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    const mainEl = document.getElementById("contenido-principal");
    mainEl?.focus({ preventScroll: true });
  }, [items]);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem = items[activeIndex] ?? items[0];
  const progressLabel = `${String(activeIndex + 1).padStart(2, "0")}/${String(
    items.length
  ).padStart(2, "0")}`;

  const renderMobileTocLinks = (
    onSelect: (id: string) => void,
    gridClasses: string
  ) => (
    <ol className={gridClasses}>
      {items.map((item, index) => {
        const isActive = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={() => onSelect(item.id)}
              aria-current={isActive ? "location" : undefined}
              className={`flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors sm:text-xs ${
                isActive
                  ? "bg-accent/12 font-medium text-ink-primary"
                  : "text-ink-secondary hover:bg-white/[0.04] hover:text-ink-primary"
              }`}
            >
              <span className="font-mono text-xs text-accent/85">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="truncate">{item.label}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Índice compacto colapsable en móvil y tablet */}
      <div ref={inlineContainerRef} className="mb-8 lg:hidden">
        <div className="rounded-xl border border-white/[0.09] bg-surface">
          <button
            ref={inlineTriggerRef}
            type="button"
            onClick={() => {
              setFloatingOpen(false);
              setMobileOpen((prev) => !prev);
            }}
            aria-expanded={mobileOpen}
            aria-controls="case-study-mobile-toc"
            className="flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <List
                className="h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span className="truncate text-xs font-medium text-ink-primary sm:text-sm">
                Índice ·{" "}
                <span className="text-ink-secondary">
                  {activeItem?.label ?? "Secciones"}
                </span>
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="font-mono text-xs text-ink-muted">
                {progressLabel}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
                  mobileOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </span>
          </button>

          {mobileOpen ? (
            <nav
              id="case-study-mobile-toc"
              aria-label={`Índice de contenidos de ${projectName}`}
              className="border-t border-white/[0.07] px-3 py-3"
            >
              {renderMobileTocLinks((id) => {
                setActiveId(id);
                setMobileOpen(false);
              }, "grid grid-cols-1 gap-1 sm:grid-cols-2")}
            </nav>
          ) : null}
        </div>
      </div>

      {/* Acceso discreto a índice y volver arriba en móvil tras superar el índice superior */}
      {showFloatingControls ? (
        <div
          ref={floatingContainerRef}
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-2 lg:hidden"
        >
          {floatingOpen ? (
            <div
              id="case-study-floating-toc"
              className="w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-white/14 bg-surface/95 shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2">
                <div className="min-w-0">
                  <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                    Contenido · {progressLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFloatingOpen(false);
                    floatingTriggerRef.current?.focus();
                  }}
                  aria-label="Cerrar índice de secciones"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink-secondary transition-colors hover:bg-surface-hover hover:text-ink-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label={`Índice rápido de ${projectName}`}
                className="max-h-[58dvh] overflow-y-auto px-2.5 py-2.5"
              >
                {renderMobileTocLinks((id) => {
                  setActiveId(id);
                  setFloatingOpen(false);
                }, "space-y-1")}
              </nav>
            </div>
          ) : null}

          <div className="inline-flex items-center gap-1 rounded-xl border border-white/14 bg-surface/95 p-1 shadow-xl backdrop-blur-md">
            <button
              ref={floatingTriggerRef}
              type="button"
              onClick={() => setFloatingOpen((prev) => !prev)}
              aria-expanded={floatingOpen}
              aria-controls="case-study-floating-toc"
              aria-label={
                floatingOpen
                  ? "Cerrar índice de secciones"
                  : `Abrir índice de secciones (${activeIndex + 1} de ${items.length})`
              }
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium text-ink-primary transition-colors hover:bg-surface-hover"
            >
              <List
                className="h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>Índice</span>
              <span className="font-mono text-xs text-ink-muted">
                {progressLabel}
              </span>
            </button>

            <span aria-hidden="true" className="h-5 w-px bg-white/12" />

            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Volver arriba"
              title="Volver arriba"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-primary transition-colors hover:bg-surface-hover"
            >
              <ArrowUp className="h-4 w-4 text-accent" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Índice sticky en escritorio */}
      <aside
        aria-label="Índice lateral de secciones"
        className="hidden lg:sticky lg:top-24 lg:block"
      >
        <div className="rounded-xl border border-white/[0.08] bg-surface/90 p-5">
          <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
            <p className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
              Contenido
            </p>
            <span className="font-mono text-xs text-accent">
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
                        className={`font-mono text-xs ${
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
              className="inline-flex min-h-9 items-center gap-1.5 rounded py-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-ink-primary focus-visible:text-ink-primary"
            >
              <ArrowUp className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Subir al encabezado</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
