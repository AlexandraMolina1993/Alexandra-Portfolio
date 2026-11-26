"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectScreenshot } from "@/data/projects";

interface ProjectGalleryModalProps {
  projectName: string;
  screenshots: readonly ProjectScreenshot[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

const NON_UI_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "TEMPLATE",
  "NEXT-ROUTE-ANNOUNCER",
]);

function isElementVisibleAndInteractive(element: HTMLElement): boolean {
  if (element.hasAttribute("hidden") || element.hasAttribute("disabled")) {
    return false;
  }

  if (element.closest("[hidden], [inert], [aria-hidden='true']")) {
    return false;
  }

  const style = window.getComputedStyle(element);
  if (style.display === "none" || style.visibility === "hidden") {
    return false;
  }

  if (element.getClientRects().length === 0) {
    return false;
  }

  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter(isElementVisibleAndInteractive);
}

/**
 * Lightbox modal accesible para explorar las capturas reales de un proyecto.
 * Soporta cierre con Escape o clic fuera del panel, navegación con flechas,
 * aislamiento inerte del fondo, focus trap robusto y conservación de proporciones.
 */
export function ProjectGalleryModal({
  projectName,
  screenshots,
  activeIndex,
  onSelectIndex,
  onClose,
  returnFocusTo,
}: ProjectGalleryModalProps) {
  const titleId = useId();
  const captionId = useId();
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(returnFocusTo ?? null);

  useEffect(() => {
    returnFocusRef.current = returnFocusTo ?? null;
  }, [returnFocusTo]);

  const total = screenshots.length;
  const safeIndex = Math.max(0, Math.min(activeIndex, total - 1));
  const currentScreenshot = screenshots[safeIndex];

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const overlayEl = overlayRef.current;
    const previousBackgroundStates = new Map<
      HTMLElement,
      { inert: boolean; ariaHidden: string | null }
    >();

    for (const child of Array.from(document.body.children)) {
      if (!(child instanceof HTMLElement)) continue;
      if (NON_UI_TAGS.has(child.tagName)) continue;
      if (overlayEl && (child === overlayEl || child.contains(overlayEl))) {
        continue;
      }

      previousBackgroundStates.set(child, {
        inert: child.inert,
        ariaHidden: child.getAttribute("aria-hidden"),
      });

      child.inert = true;
      child.setAttribute("aria-hidden", "true");
    }

    closeButtonRef.current?.focus();

    return () => {
      for (const [element, previousState] of previousBackgroundStates) {
        element.inert = previousState.inert;
        if (previousState.ariaHidden === null) {
          element.removeAttribute("aria-hidden");
        } else {
          element.setAttribute("aria-hidden", previousState.ariaHidden);
        }
      }

      document.body.style.overflow = previousOverflow;

      const focusTarget = returnFocusRef.current ?? previouslyFocused;
      if (focusTarget?.isConnected) {
        focusTarget.focus();
      }
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (total > 1 && event.key === "ArrowRight") {
        event.preventDefault();
        onSelectIndex((safeIndex + 1) % total);
        return;
      }

      if (total > 1 && event.key === "ArrowLeft") {
        event.preventDefault();
        onSelectIndex((safeIndex - 1 + total) % total);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = getFocusableElements(dialogRef.current);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        const isInside = active ? focusables.includes(active) : false;

        if (!isInside) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onSelectIndex, safeIndex, total]);

  if (!currentScreenshot || typeof document === "undefined") {
    return null;
  }

  const handlePrevious = () => {
    onSelectIndex((safeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    onSelectIndex((safeIndex + 1) % total);
  };

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={captionId}
        className="flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/[0.12] bg-surface shadow-2xl"
      >
        {/* Barra superior */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
              {projectName} · Captura {safeIndex + 1} de {total}
            </p>
            <h2
              id={titleId}
              className="truncate text-sm font-semibold text-ink-primary sm:text-base"
            >
              {currentScreenshot.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar galería de capturas"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-canvas text-ink-secondary transition-colors hover:border-white/25 hover:bg-surface-hover hover:text-ink-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Visor principal con proporciones preservadas */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-canvas px-3 py-3 sm:px-16 sm:py-6">
          {total > 1 ? (
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Ver captura anterior"
              className="absolute left-2.5 z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-surface/90 text-ink-primary backdrop-blur-sm transition-colors hover:border-accent/50 hover:bg-surface-hover sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : null}

          <div className="flex max-h-[50dvh] w-full items-center justify-center overflow-hidden sm:max-h-[62dvh]">
            <Image
              key={currentScreenshot.src}
              src={currentScreenshot.src}
              alt={currentScreenshot.alt}
              width={currentScreenshot.width}
              height={currentScreenshot.height}
              quality={90}
              loading="eager"
              sizes="(max-width: 640px) 94vw, (max-width: 1200px) 84vw, 960px"
              className="h-auto max-h-[50dvh] w-auto max-w-full rounded-md border border-white/[0.08] object-contain sm:max-h-[62dvh]"
            />
          </div>

          {total > 1 ? (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Ver captura siguiente"
              className="absolute right-2.5 z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-surface/90 text-ink-primary backdrop-blur-sm transition-colors hover:border-accent/50 hover:bg-surface-hover sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Pie con descripción, navegación móvil y miniaturas */}
        <div className="space-y-3 border-t border-white/[0.08] bg-surface-elevated/90 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p
              id={captionId}
              className="text-xs leading-relaxed text-ink-secondary sm:text-sm"
            >
              {currentScreenshot.caption}
            </p>

            {total > 1 ? (
              <div className="flex shrink-0 items-center justify-between gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-canvas px-3.5 py-2.5 text-xs font-medium text-ink-primary transition-colors hover:border-white/25 hover:bg-surface-hover"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Anterior</span>
                </button>
                <span className="font-mono text-xs text-ink-muted">
                  {safeIndex + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-canvas px-3.5 py-2.5 text-xs font-medium text-ink-primary transition-colors hover:border-white/25 hover:bg-surface-hover"
                >
                  <span>Siguiente</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>

          {total > 1 ? (
            <ul
              aria-label={`Miniaturas de ${projectName}`}
              className="flex items-start gap-2 overflow-x-auto pb-1"
            >
              {screenshots.map((shot, index) => {
                const isActive = index === safeIndex;
                return (
                  <li key={shot.src} className="w-28 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectIndex(index)}
                      aria-label={`Ver captura ${index + 1}: ${shot.title}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`group relative flex w-full flex-col overflow-hidden rounded-md border bg-canvas text-left transition-colors ${
                        isActive
                          ? "border-accent ring-1 ring-accent/50"
                          : "border-white/[0.09] opacity-75 hover:border-white/25 hover:opacity-100"
                      }`}
                    >
                      <div className="relative h-14 w-full overflow-hidden bg-[#0c0c10] sm:h-16">
                        <Image
                          src={shot.src}
                          alt=""
                          fill
                          sizes="112px"
                          className="object-contain p-0.5"
                        />
                      </div>
                      <span className="block w-full truncate border-t border-white/[0.06] px-2 py-1 text-xs font-medium text-ink-secondary group-hover:text-ink-primary">
                        {shot.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
