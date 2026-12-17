"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const rotatingImages = [
  // Local, pre-compressed copies of these photos: a cold /_next/image request
  // for a remote Unsplash URL took ~1.6s (download + encode) and this first
  // frame is the LCP element. Local files encode in ~80ms.
  "/images/hero-team.webp",
  "/images/hero-collab.webp",
  "/images/hero-workshop.webp",
  "/images/hero-dev.webp",
];

/**
 * The slideshow is isolated in its own component so its 4s state updates only
 * re-render this <Image> — previously they re-rendered the whole hero (text,
 * stats, and the particle canvas) every few seconds.
 *
 * Rotation timing note: this image is the Largest Contentful Paint element, and
 * every newly painted image registers a *fresh* LCP candidate with a later
 * timestamp — an auto-advancing slideshow therefore keeps pushing LCP back
 * several seconds (measured 3.2s instead of ~0.9s). So the slideshow only
 * starts once the visitor interacts (which finalises LCP) or after a long
 * 12s dwell for passive viewers.
 */
const START_AFTER_MS = 12000;
const ROTATE_MS = 4000;
const INTERACTION_EVENTS = ["pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;

export default function HeroShowcase() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isRotating, setIsRotating] = useState(false);

  // Arm the slideshow: first user interaction wins, the dwell timer is a fallback
  useEffect(() => {
    if (isRotating) return;

    const start = () => setIsRotating(true);
    INTERACTION_EVENTS.forEach((event) =>
      window.addEventListener(event, start, { once: true, passive: true })
    );
    const timer = window.setTimeout(start, START_AFTER_MS);

    return () => {
      INTERACTION_EVENTS.forEach((event) => window.removeEventListener(event, start));
      window.clearTimeout(timer);
    };
  }, [isRotating]);

  useEffect(() => {
    if (!isRotating) return;

    const interval = window.setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % rotatingImages.length);
        setIsAnimating(false);
      }, 500);
    }, ROTATE_MS);

    return () => window.clearInterval(interval);
  }, [isRotating]);

  return (
    <div className="absolute inset-0">
      <Image
        src={rotatingImages[currentImageIndex]}
        alt="The LO Platforms team at work"
        fill
        sizes="(max-width: 640px) 280px, (max-width: 768px) 400px, 500px"
        quality={70}
        // First paint image is the LCP candidate — the rest stay lazy
        fetchPriority={currentImageIndex === 0 ? "high" : "auto"}
        loading={currentImageIndex === 0 ? "eager" : "lazy"}
        className={`object-cover transition-all duration-700 ease-in-out ${
          isAnimating ? "scale-110 opacity-0" : "scale-100 opacity-100"
        }`}
      />
    </div>
  );
}
