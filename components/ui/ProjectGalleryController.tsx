"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { Images } from "lucide-react";
import { ProjectGalleryModal } from "@/components/ui/ProjectGalleryModal";
import type { ProjectScreenshot } from "@/data/projects";

interface ProjectGalleryContextValue {
  openGallery: (index: number, trigger: HTMLElement | null) => void;
}

const ProjectGalleryContext = createContext<ProjectGalleryContextValue | null>(
  null
);

export function useProjectGallery() {
  return useContext(ProjectGalleryContext);
}

interface ProjectGalleryProviderProps {
  projectName: string;
  screenshots: readonly ProjectScreenshot[];
  children: ReactNode;
}

interface GalleryState {
  index: number;
  trigger: HTMLElement | null;
}

/**
 * Proveedor cliente mínimo para coordinar el lightbox de una tarjeta de proyecto
 * sin convertir el contenido estático de `ProjectCard` en Client Component.
 */
export function ProjectGalleryProvider({
  projectName,
  screenshots,
  children,
}: ProjectGalleryProviderProps) {
  const [galleryState, setGalleryState] = useState<GalleryState | null>(null);

  const openGallery = useCallback(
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

  return (
    <ProjectGalleryContext.Provider value={{ openGallery }}>
      {children}

      {galleryState !== null && screenshots.length > 0 ? (
        <ProjectGalleryModal
          projectName={projectName}
          screenshots={screenshots}
          activeIndex={galleryState.index}
          onSelectIndex={handleSelectIndex}
          onClose={handleClose}
          returnFocusTo={galleryState.trigger}
        />
      ) : null}
    </ProjectGalleryContext.Provider>
  );
}

interface ProjectGalleryTriggerButtonProps {
  screenshotCount: number;
}

export function ProjectGalleryTriggerButton({
  screenshotCount,
}: ProjectGalleryTriggerButtonProps) {
  const gallery = useProjectGallery();

  if (screenshotCount === 0) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={(event) => gallery?.openGallery(0, event.currentTarget)}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/12 bg-surface px-4 py-2.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-accent/45 hover:bg-surface-hover hover:text-ink-primary focus-visible:border-accent focus-visible:text-ink-primary sm:ml-auto"
    >
      <Images className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      <span>Galería ({screenshotCount})</span>
    </button>
  );
}
