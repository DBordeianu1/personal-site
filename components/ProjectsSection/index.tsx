"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import type { Project } from "@/data/projects";
import { LinkIcon } from "@/components/LinkIcon";

type Props = { projects: Project[] };

const REVEAL_STYLE = {
  opacity: 0,
  transform: "translateY(24px)",
  transition: "none",
} as const;

function Slideshow({ images, preload, className }: { images: StaticImageData[]; preload?: boolean; className: string }) {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <Image
        src={images[idx]}
        alt={`Screenshot ${idx + 1}`}
        className="h-auto w-full"
        sizes="100vw"
        unoptimized={images[idx].src.endsWith(".png")}
        preload={preload && idx === 0}
      />
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60"
          >
            <FontAwesomeIcon icon={faAngleLeft} aria-hidden="true" />
          </button>
          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60"
          >
            <FontAwesomeIcon icon={faAngleRight} aria-hidden="true" />
          </button>
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1.5 w-1.5 cursor-pointer rounded-full transition-colors ${
                  i === idx ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function TechPill({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-neutral-300 dark:border-neutral-600 px-2.5 py-0.5 text-xs text-neutral-600 dark:text-neutral-300">
      {label}
    </span>
  );
}

function LinkButton({ href, label, variant = "outline" }: { href: string; label: string; variant?: "outline" | "filled" | "faded" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        variant === "faded"
          ? "inline-flex items-center rounded-lg border border-neutral-200 dark:border-neutral-700 px-3 py-1.5 text-sm text-neutral-400 transition-colors hover:border-neutral-500 hover:text-neutral-900 dark:bg-neutral-700 dark:text-white dark:hover:bg-neutral-600 dark:hover:border-neutral-600 dark:hover:text-neutral-100"
          : variant === "filled"
          ? "inline-flex items-center rounded-lg bg-neutral-400 dark:bg-neutral-200 px-3 py-1.5 text-sm font-medium text-white dark:text-neutral-600 transition-colors hover:bg-neutral-500 dark:hover:bg-white dark:hover:text-neutral-400"
          : "inline-flex items-center rounded-lg border border-neutral-300 dark:border-neutral-700 dark:bg-neutral-700 px-3 py-1.5 text-sm text-neutral-700 dark:text-white transition-colors hover:border-neutral-500 hover:text-neutral-900 dark:hover:bg-neutral-600 dark:hover:border-neutral-600 dark:hover:text-neutral-100"
      }
    >
      {label}<LinkIcon />
    </a>
  );
}

// Share of a featured card's width given to the image when the text sits beside it.
const IMAGE_SHARE = 0.6;

function FeaturedCard({ project: f }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [sideBySide, setSideBySide] = useState(false);

  const images = f.images ?? (f.imageSrc ? [f.imageSrc] : []);
  // Capping the card at the image's own width means it is never stretched.
  const maxWidth = images.length ? Math.min(...images.map((image) => image.width)) : undefined;
  // Width over height of the shortest image, so the text has to fit beside every slide.
  const ratio = images.length ? Math.max(...images.map((image) => image.width / image.height)) : 0;

  // The text goes beside the image only if it is no taller than the image there,
  // which avoids both cropping the image and leaving empty strips around it.
  useEffect(() => {
    const card = cardRef.current;
    const text = textRef.current;
    if (!card || !text || !ratio) return;

    const observer = new ResizeObserver(() => {
      const width = card.clientWidth;
      const { style } = text;
      const previous = { width: style.width, flex: style.flex };
      style.width = `${width * (1 - IMAGE_SHARE)}px`;
      style.flex = "none";
      const textHeight = text.offsetHeight;
      Object.assign(style, previous);
      setSideBySide(textHeight <= (width * IMAGE_SHARE) / ratio);
    });

    observer.observe(card);
    observer.observe(text);
    return () => observer.disconnect();
  }, [ratio]);

  return (
    <div
      ref={cardRef}
      data-reveal
      style={{ ...REVEAL_STYLE, maxWidth }}
      className="mx-auto w-full rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-md"
    >
      <div className={`flex ${sideBySide ? "flex-row items-center" : "flex-col"}`}>
        {images.length > 0 && (
          <div className="shrink-0" style={{ width: sideBySide ? `${IMAGE_SHARE * 100}%` : "100%" }}>
            <Slideshow images={images} preload className={sideBySide ? "rounded-l-2xl" : "rounded-t-2xl"} />
          </div>
        )}
        <div ref={textRef} className={`flex min-w-0 flex-col gap-4 p-8 ${sideBySide ? "flex-1" : ""}`}>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-[#DDEAF7] dark:bg-[#1A5C9A] px-3 py-1 text-xs font-medium text-[#1A5C9A] dark:text-[#DDEAF7]">
            Featured
          </span>
          {f.teamProject && (
            <span className="rounded-full bg-[#FFEEAB] dark:bg-[#A8795E] px-3 py-1 text-xs font-medium text-[#A8795E] dark:text-[#FFEEAB]">
              Team project
            </span>
          )}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{f.name}</h2>
          <p className="mt-1 text-sm text-neutral-400 dark:text-neutral-400">{f.period}</p>
          <p className="mt-1 text-base font-medium text-neutral-700 dark:text-neutral-300">{f.tagline}</p>
        </div>
        {f.description && (
          <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">{f.description}</p>
        )}
        <div className="flex flex-wrap gap-2">
          {f.techStack.map((tech) => (
            <TechPill key={tech} label={tech} />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {f.githubUrl && <LinkButton href={f.githubUrl} label="GitHub" variant="filled" />}
          {f.liveUrl && <LinkButton href={f.liveUrl} label="Live demo" />}
          {f.youtubeUrl && <LinkButton href={f.youtubeUrl} label="YouTube" variant="faded" />}
        </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection({ projects }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const featured = projects
    .filter((p) => p.featured)
    .sort((a, b) => b.date.localeCompare(a.date));
  const rest = projects
    .filter((p) => !p.featured)
    .sort((a, b) => b.date.localeCompare(a.date));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-reveal]"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.style.transition = "opacity 0.55s ease-out, transform 0.55s ease-out";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            setTimeout(() => {
              if (el.style.opacity === "1") {
                el.style.transition = "";
                el.style.transform = "";
                el.style.opacity = "";
              }
            }, 600);
          } else {
            el.style.transition = "none";
            el.style.opacity = "0";
            const exitedTop = entry.boundingClientRect.top < 0;
            el.style.transform = exitedTop ? "translateY(-24px)" : "translateY(24px)";
          }
        });
      },
      { threshold: 0.08 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [projects]);

  if (projects.length === 0) {
    return (
      <p className="text-base text-neutral-400">No projects yet — check back soon.</p>
    );
  }

  return (
    <div ref={containerRef} className="space-y-8">

      {/* Featured — full-width cards, one per featured project */}
      {featured.map((f) => (
        <FeaturedCard key={f.name} project={f} />
      ))}

      {/* Grid — hover + reveal on the same element */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {rest.map((project) => (
            <div
              key={project.name}
              data-reveal
              style={{ ...REVEAL_STYLE, maxWidth: project.imageSrc?.width }}
              className="mx-auto w-full flex flex-col h-full rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-md"
            >
              {project.imageSrc && (
                <div className="w-full overflow-hidden rounded-t-2xl">
                  <Image
                    src={project.imageSrc}
                    alt={`${project.name} screenshot`}
                    className="h-auto w-full"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    unoptimized={project.imageSrc.src.endsWith(".png")}
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-4 p-5">
                {project.teamProject && (
                  <span className="w-fit rounded-full bg-[#FFEEAB] dark:bg-[#A8795E] px-2.5 py-0.5 text-xs font-medium text-[#A8795E] dark:text-[#FFEEAB]">
                    Team project
                  </span>
                )}
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">{project.name}</h3>
                  <p className="text-xs text-neutral-400 dark:text-neutral-400">{project.period}</p>
                  <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{project.tagline}</p>
                  {project.description && (
                    <p className="pt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">{project.description}</p>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <TechPill key={tech} label={tech} />
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  {project.githubUrl && <LinkButton href={project.githubUrl} label="GitHub" variant="filled" />}
                  {project.liveUrl && <LinkButton href={project.liveUrl} label="Live demo" />}
                  {project.youtubeUrl && <LinkButton href={project.youtubeUrl} label="YouTube" variant="faded" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
