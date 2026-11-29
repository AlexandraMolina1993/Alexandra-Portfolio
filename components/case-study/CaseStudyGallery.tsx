"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Images, Maximize2 } from "lucide-react";
import { ProjectGalleryModal } from "@/components/ui/ProjectGalleryModal";
import type { ProjectScreenshot } from "@/data/projects";

interface CaseStudyGalleryProps {
  projectName: string;
  screenshots: readonly ProjectScreenshot[];
  note?: string;
}

export function CaseStudyGallery({
  projectName,
  screenshots,
  note,
}: CaseStudyGalleryProps) {
  const [galleryState, setGalleryState] = useState<{
    index: number;
    trigger: HTMLElement | null;
  } | null>(null);

  const handleOpen = useCallback(
    (index: number, trigger: HTMLElement | null) => {
      setGalleryState({ index, trigger });
    },
    []
  );

  const handleSelectIndex = useCallback((index: number) => {
    setGalleryState((prev) => (prev ? { ...prev, index } : null));
  }, []);

  const handleClose = useCallback(() => {
    setGalleryState(null);
  }, []);

  if (screenshots.length === 0) {
    return null;
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-secondary">
            Capturas reales de la aplicación. Seleccioná cualquier imagen para
            inspeccionarla en vista ampliada y recorrer la galería completa.
          </p>
          <button
            type="button"
            onClick={(event) => handleOpen(0, event.currentTarget)}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/12 bg-surface px-4 py-2.5 text-xs font-medium text-ink-primary transition-colors duration-200 hover:border-accent/50 hover:bg-surface-hover"
          >
            <Images className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Abrir visor completo ({screenshots.length})</span>
          </button>
        </div>

        {note ? (
          <p className="rounded-lg border border-white/[0.07] bg-canvas/75 px-4 py-3 text-xs leading-relaxed text-ink-muted">
            {note}
          </p>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          {screenshots.map((shot, index) => (
            <figure
              key={shot.src}
              className="group overflow-hidden rounded-xl border border-white/[0.09] bg-surface transition-colors duration-200 hover:border-accent/40"
            >
              <button
                type="button"
                onClick={(event) => handleOpen(index, event.currentTarget)}
                aria-label={`Ampliar captura ${index + 1} de ${projectName}: ${shot.title}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0c0c10] p-2 text-left"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  quality={90}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                  className="h-full w-full rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-canvas/90 px-2.5 py-1 font-mono text-xs text-ink-primary backdrop-blur-sm transition-colors group-hover:border-accent/50 group-hover:text-white">
                  <Maximize2
                    className="h-3 w-3 text-accent"
                    aria-hidden="true"
                  />
                  <span>Ampliar</span>
                </span>
              </button>

              <figcaption className="space-y-1 border-t border-white/[0.07] px-4 py-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink-primary">
                    {shot.title}
                  </p>
                  <span className="shrink-0 font-mono text-xs text-ink-muted">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(screenshots.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  {shot.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {galleryState !== null ? (
        <ProjectGalleryModal
          projectName={projectName}
          screenshots={screenshots}
          activeIndex={galleryState.index}
          onSelectIndex={handleSelectIndex}
          onClose={handleClose}
          returnFocusTo={galleryState.trigger}
        />
      ) : null}
    </>
  );
}
