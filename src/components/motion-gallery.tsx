"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "./arrow";

const clips = [
  {
    title: "On the mat",
    slug: "on-the-mat",
    description: "A sunlit studio sequence moves from a held side plank to a seated stretch on the ivory ViEli mat.",
  },
  {
    title: "Studio strength",
    slug: "studio-strength",
    description: "An athlete holds two ivory capsule dumbbells in a standing curl pose, followed by a close-up of the weights.",
  },
  {
    title: "A closer look",
    slug: "a-closer-look",
    description: "The camera glides over two capsule dumbbells and a thin ivory mat with the taupe ViEli seal inside its semicircular end.",
  },
];

export function MotionGallery() {
  const track = useRef<HTMLUListElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState<number>();
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const row = track.current;
    if (!row) return;
    const start = row.scrollLeft < 2;
    const end = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
    setEdges((current) => current.start === start && current.end === end ? current : { start, end });
  }, []);

  useEffect(() => {
    const row = track.current;
    if (!row) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(row);
    return () => observer.disconnect();
  }, [updateEdges]);

  function scrollCards(direction: -1 | 1) {
    const row = track.current;
    const firstCard = row?.firstElementChild;
    if (!row || !firstCard) return;
    const distance = firstCard.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: distance * direction, behavior: reduceMotion ? "instant" : "smooth" });
  }

  function playClip(index: number) {
    const video = videos.current[index];
    if (!video) return;
    for (const other of videos.current) {
      if (other !== video) other?.pause();
    }
    setActive(index);
    video.controls = true;
    video.focus({ preventScroll: true });
    void video.play().catch(() => {
      // The native controls also allow playback if the browser rejects the first request.
    });
  }

  return (
    <section id="motion" className="motion-gallery section-inner" aria-labelledby="motion-title">
      <div className="shell motion-heading">
        <h2 id="motion-title">ViEli in <em>Motion.</em></h2>
        <div className="motion-nav">
          <button type="button" className="circle-control" aria-label="Previous clips" aria-controls="motion-track" aria-disabled={edges.start} onClick={() => scrollCards(-1)}>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M15.5 10h-11m4.5-4.5L4.5 10 9 14.5" stroke="currentColor" strokeWidth="1.25" /></svg>
          </button>
          <button type="button" className="circle-control" aria-label="Next clips" aria-controls="motion-track" aria-disabled={edges.end} onClick={() => scrollCards(1)}>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10h11M11 5.5l4.5 4.5-4.5 4.5" stroke="currentColor" strokeWidth="1.25" /></svg>
          </button>
        </div>
      </div>
      <ul id="motion-track" ref={track} className="motion-track" aria-label="ViEli studio clips" role="list" tabIndex={0} onScroll={updateEdges}>
        {clips.map(({ title, slug, description }, index) => (
          <li className="motion-card" key={slug}>
            <div className="motion-media">
              <video
                aria-label={title}
                aria-describedby={`clip-${slug}-description`}
                ref={(element) => { videos.current[index] = element; }}
                tabIndex={active === index ? 0 : -1}
                playsInline
                muted
                controls={active === index}
                preload="none"
                poster={`/motion/${slug}.webp`}
                src={`/motion/${slug}.mp4`}
              />
              {active !== index && (
                <button type="button" className="motion-play circle-control" aria-label={`Play ${title}`} onClick={() => playClip(index)}>
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4.5 8 5.5-8 5.5Z" fill="currentColor" /></svg>
                </button>
              )}
            </div>
            <h3>{title}</h3>
            <p className="sr-only" id={`clip-${slug}-description`}>{description}</p>
          </li>
        ))}
        <li id="discover" className="motion-card">
          <div className="motion-media motion-story">
            <p>Move. Balance.<br /><em>Become.</em></p>
            <Link className="text-link" href="/about/">Our story <Arrow /></Link>
          </div>
        </li>
      </ul>
    </section>
  );
}
