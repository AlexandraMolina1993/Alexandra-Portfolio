"use client";

import Image from "next/image";
import { Images, Maximize2 } from "lucide-react";
import { useProjectGallery } from "@/components/ui/ProjectGalleryController";
import type { ProjectScreenshot } from "@/data/projects";

interface ProjectVisualPreviewProps {
  projectName: string;
  screenshots: readonly ProjectScreenshot[];
}

/**
 * Renderiza la captura principal representativa y la tira de miniaturas
 * interactivas de un proyecto, conectadas al lightbox mediante contexto cliente.
 */
export function ProjectVisualPreview({
  projectName,
  screenshots,
}: ProjectVisualPreviewProps) {
  const gallery = useProjectGallery();
  const primaryScreenshot = screenshots[0];

  if (!primaryScreenshot) {
    return null;
  }

  const totalScreenshots = screenshots.length;

  return (
    <div className="space-y-2.5">
      {/* Captura principal representativa */}
      <div className="overflow-hidden rounded-lg border border-white/[0.09] bg-canvas">
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-surface/90 px-3.5 py-2">
          <span className="truncate font-mono text-xs text-ink-secondary">
            {primaryScreenshot.title}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-ink-muted">
            <Images className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>
              {totalScreenshots}{" "}
              {totalScreenshots === 1 ? "captura" : "capturas"}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={(event) => gallery?.openGallery(0, event.currentTarget)}
          aria-label={`Ampliar captura principal de ${projectName}: ${primaryScreenshot.title}`}
          className="group/preview relative block aspect-[16/9] w-full overflow-hidden bg-[#0c0c10] p-1.5 text-left"
        >
          <Image
            src={primaryScreenshot.src}
            alt={primaryScreenshot.alt}
            width={primaryScreenshot.width}
            height={primaryScreenshot.height}
            quality={90}
            sizes="(max-width: 640px) calc(100vw - 64px), (max-width: 1024px) calc(100vw - 128px), 480px"
            className="h-full w-full rounded-[4px] object-contain transition-transform duration-300 group-hover/preview:scale-[1.01]"
          />

          <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-canvas/90 px-2.5 py-1 font-mono text-xs text-ink-primary backdrop-blur-sm transition-colors group-hover/preview:border-accent/50 group-hover/preview:text-white">
            <Maximize2 className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>Ampliar</span>
          </span>
        </button>
      </div>

      {/* Tira de acceso rápido a las capturas del proyecto */}
      {totalScreenshots > 1 ? (
        <div
          className={`grid gap-2 ${
            totalScreenshots === 4
              ? "grid-cols-2 sm:grid-cols-4"
              : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          }`}
        >
          {screenshots.map((screenshot, index) => (
            <button
              key={screenshot.src}
              type="button"
              onClick={(event) =>
                gallery?.openGallery(index, event.currentTarget)
              }
              aria-label={`Abrir captura ${index + 1} de ${projectName}: ${screenshot.title}`}
              className="group/thumb overflow-hidden rounded-md border border-white/[0.08] bg-canvas text-left transition-colors hover:border-accent/50 focus-visible:border-accent"
            >
              <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#0c0c10] p-0.5">
                <Image
                  src={screenshot.src}
                  alt=""
                  width={screenshot.width}
                  height={screenshot.height}
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 120px"
                  className="h-full w-full object-contain transition-opacity duration-200 group-hover/thumb:opacity-95"
                />
              </div>
              <span className="block truncate border-t border-white/[0.06] px-2 py-1 text-xs text-ink-muted transition-colors group-hover/thumb:text-ink-primary">
                {screenshot.title}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
