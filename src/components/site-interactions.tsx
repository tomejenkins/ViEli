"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function MobileNavigation({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (menu.current?.open && event.target instanceof Node && !menu.current.contains(event.target)) {
        menu.current.open = false;
      }
    }

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return (
    <details
      className="mobile-nav"
      ref={menu}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          trigger.current?.focus();
        }
      }}
    >
      <summary ref={trigger}>
        <span className="menu-icon" aria-hidden="true" />
        <span className="sr-only">Menu</span>
      </summary>
      <nav aria-label="Main" onClick={(event) => {
        if (menu.current && event.target instanceof Element && event.target.closest("a")) {
          menu.current.open = false;
        }
      }}>
        {children}
      </nav>
    </details>
  );
}

const movement = ["Move", "Balance", "Become"];

export function MovementRibbon() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="movement-ribbon" data-paused={paused}>
      <p className="sr-only">Move. Balance. Become.</p>
      <div className="ribbon-window" aria-hidden="true">
        <div className="ribbon-track">
          {[0, 1].map((copy) => (
            <div className="ribbon-group" key={copy}>
              {Array.from({ length: 12 }, (_, index) => (
                <span className="ribbon-phrase" key={index}>
                  {movement.map((word) => <span key={word}>{word}<span className="ribbon-dot" /></span>)}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button className="ribbon-toggle" type="button" onClick={() => setPaused((current) => !current)} aria-label={paused ? "Play movement banner" : "Pause movement banner"}>
        {paused ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5 3 8 5-8 5Z" fill="currentColor" /></svg> : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3v10m4-10v10" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>}
      </button>
    </div>
  );
}
