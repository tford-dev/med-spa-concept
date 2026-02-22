"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/types";

interface GalleryLightboxProps {
  items: GalleryItem[];
  previewCount?: number;
  showViewAllLink?: boolean;
}

const filterOptions = ["All", "Injectables", "Skin", "Laser", "Body"] as const;

export function GalleryLightbox({
  items,
  previewCount,
  showViewAllLink = false
}: GalleryLightboxProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof filterOptions)[number]>("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filteredItems = useMemo(() => {
    const baseItems =
      activeFilter === "All" ? items : items.filter((item) => item.category === activeFilter);

    return previewCount ? baseItems.slice(0, previewCount) : baseItems;
  }, [activeFilter, items, previewCount]);

  useEffect(() => {
    if (!selectedItem) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedItem(null);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements || focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [selectedItem]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
        {filterOptions.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition focus-visible:ring-2 focus-visible:ring-teal ${
              activeFilter === filter
                ? "bg-charcoal text-white"
                : "border border-champagne bg-white text-charcoal hover:bg-ivory"
            }`}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-3xl border border-champagne bg-white shadow-card"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(item)}
              className="block w-full text-left focus-visible:ring-2 focus-visible:ring-teal"
              aria-label={`Open before and after for ${item.treatment}`}
            >
              <div className="grid grid-cols-2">
                <div className="relative h-40">
                  <Image src={item.beforeImage} alt={item.altBefore} fill className="object-cover" />
                </div>
                <div className="relative h-40">
                  <Image src={item.afterImage} alt={item.altAfter} fill className="object-cover" />
                </div>
              </div>
              <div className="space-y-2 p-4">
                <h3 className="font-serif text-xl text-charcoal">{item.treatment}</h3>
                <p className="text-sm text-stone">Concern: {item.concern}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-teal">{item.sessions}</p>
                <p className="text-xs text-stone">Individual results vary.</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      {showViewAllLink ? (
        <div className="mt-8 text-center">
          <Link
            href="/gallery"
            className="rounded-md px-1 text-sm font-semibold text-teal hover:text-charcoal focus-visible:ring-2 focus-visible:ring-teal"
          >
            View Full Before & After Gallery
          </Link>
        </div>
      ) : null}

      {selectedItem ? (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedItem(null);
            }
          }}
        >
          <div ref={dialogRef} className="relative max-w-4xl rounded-3xl bg-white p-5 md:p-8" tabIndex={-1}>
            <button
              ref={closeButtonRef}
              type="button"
              className="absolute right-4 top-4 rounded-full border border-champagne px-3 py-1 text-sm focus-visible:ring-2 focus-visible:ring-teal"
              onClick={() => setSelectedItem(null)}
            >
              Close
            </button>
            <h4 id="gallery-lightbox-title" className="pr-14 font-serif text-3xl text-charcoal">
              {selectedItem.treatment}
            </h4>
            <p className="mt-2 text-sm text-stone">
              {selectedItem.concern} • {selectedItem.sessions}
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.18em] text-stone">Before</p>
                <div className="relative h-72 overflow-hidden rounded-2xl">
                  <Image src={selectedItem.beforeImage} alt={selectedItem.altBefore} fill className="object-cover" />
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.18em] text-stone">After</p>
                <div className="relative h-72 overflow-hidden rounded-2xl">
                  <Image src={selectedItem.afterImage} alt={selectedItem.altAfter} fill className="object-cover" />
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-stone">Individual results vary. Consultation is required to determine candidacy.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
