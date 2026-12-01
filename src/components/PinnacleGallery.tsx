"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PINNACLE_GALLERY } from "@/lib/site";

type GalleryPhoto = {
  event: (typeof PINNACLE_GALLERY)[number];
  photo: (typeof PINNACLE_GALLERY)[number]["photos"][number];
};

export function PinnacleGallery() {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [expandedEvents, setExpandedEvents] = useState<string[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchStartRef = useRef<number | null>(null);
  const isOpen = activePhoto !== null;

  function movePhoto(direction: number) {
    setActivePhoto((current) => {
      if (!current) return current;
      const photos = current.event.photos;
      const currentIndex = photos.findIndex((photo) => photo.src === current.photo.src);
      return { event: current.event, photo: photos[(currentIndex + direction + photos.length) % photos.length] };
    });
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePhoto(null);
      } else if (event.key === "ArrowRight") {
        movePhoto(1);
      } else if (event.key === "ArrowLeft") {
        movePhoto(-1);
      } else if (event.key === "Tab") {
        const buttons = document.querySelectorAll<HTMLButtonElement>(".pinnacle-lightbox button:not(:disabled)");
        if (!buttons.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      openerRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <div className="pinnacle-gallery__events">
        {PINNACLE_GALLERY.map((event, eventIndex) => (
          <section
            className={`pinnacle-gallery__event pinnacle-gallery__event--${event.id}`}
            key={event.id}
          >
            <header className="pinnacle-gallery__event-header">
              <span aria-hidden="true">0{eventIndex + 1}</span>
              <div>
                <p>{event.code}</p>
                <h3>{event.title}</h3>
              </div>
              <p>
                {event.location}
                <span>{event.date}</span>
              </p>
            </header>
            {event.description ? (
              <p className="pinnacle-gallery__event-summary">
                {event.description}
              </p>
            ) : null}
            {event.link ? (
              <a
                className="pinnacle-gallery__event-link"
                href={event.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {event.link.label}
              </a>
            ) : null}
            <div id={`gallery-${event.id}`} className={`pinnacle-gallery__collage${expandedEvents.includes(event.id) ? " pinnacle-gallery__collage--expanded" : ""}`}>
              {event.photos.map((photo, photoIndex) => (
                <button
                  className={`pinnacle-gallery__tile pinnacle-gallery__tile--${photo.orientation}`}
                  type="button"
                  key={photo.src}
                  aria-label={`Open ${photo.caption} in the photo viewer`}
                  onClick={(clickEvent) => {
                    openerRef.current = clickEvent.currentTarget;
                    setActivePhoto({ event, photo });
                  }}
                  onContextMenu={(event) => event.preventDefault()}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 720px) 100vw, 25vw"
                  />
                  <span className="sr-only">Photo {photoIndex + 1}</span>
                </button>
              ))}
            </div>
            {event.photos.length > 3 ? (
              <button className="pinnacle-gallery__expand" type="button" aria-controls={`gallery-${event.id}`} aria-expanded={expandedEvents.includes(event.id)} onClick={() => setExpandedEvents((current) => current.includes(event.id) ? current.filter((id) => id !== event.id) : [...current, event.id])}>
                {expandedEvents.includes(event.id) ? "Show fewer photos" : `View all ${event.photos.length} photos`}
              </button>
            ) : null}
          </section>
        ))}
      </div>

      {activePhoto ? (
        <div
          className="pinnacle-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pinnacle-lightbox-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setActivePhoto(null);
            }
          }}
        >
          <div className="pinnacle-lightbox__panel">
            <button
              className="pinnacle-lightbox__close"
              ref={closeRef}
              type="button"
              onClick={() => setActivePhoto(null)}
            >
              Close
            </button>
            <div
              className="pinnacle-lightbox__image"
              onContextMenu={(event) => event.preventDefault()}
              onTouchStart={(event) => { touchStartRef.current = event.touches[0]?.clientX ?? null; }}
              onTouchEnd={(event) => {
                const end = event.changedTouches[0]?.clientX;
                if (touchStartRef.current !== null && end !== undefined && Math.abs(end - touchStartRef.current) > 55) {
                  movePhoto(end < touchStartRef.current ? 1 : -1);
                }
                touchStartRef.current = null;
              }}
            >
              <Image
                src={activePhoto.photo.src}
                alt={activePhoto.photo.alt}
                fill
                sizes="(max-width: 720px) 94vw, 82vw"
                priority
              />
            </div>
            <div className="pinnacle-lightbox__caption">
              <p>
                {activePhoto.event.code} / {activePhoto.event.location}
              </p>
              <p id="pinnacle-lightbox-title">{activePhoto.photo.caption}</p>
            </div>
            <div className="pinnacle-lightbox__navigation" aria-label="Photo navigation">
              <button type="button" onClick={() => movePhoto(-1)} aria-label="Previous photo">&#8592;</button>
              <span aria-live="polite">{activePhoto.event.photos.findIndex((photo) => photo.src === activePhoto.photo.src) + 1} / {activePhoto.event.photos.length}</span>
              <button type="button" onClick={() => movePhoto(1)} aria-label="Next photo">&#8594;</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
