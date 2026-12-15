"use client";

import { useEffect } from "react";

type OnInteractionScriptProps = {
  /** Script URL to inject. */
  src: string;
  /** Optional inline JS run once, immediately before the script is injected. */
  inline?: string;
};

const EVENTS = ["pointerdown", "keydown", "touchstart", "scroll"] as const;

/**
 * Loads a third-party script only after the visitor's first real interaction.
 * Keeps ad scripts off the critical path and out of the first paint, and means
 * a visitor who only reads the page never receives a popup.
 */
export default function OnInteractionScript({ src, inline }: OnInteractionScriptProps) {
  useEffect(() => {
    let loaded = false;

    const load = () => {
      if (loaded) return;
      loaded = true;
      for (const name of EVENTS) window.removeEventListener(name, load);

      if (inline) {
        const config = document.createElement("script");
        config.text = inline;
        document.head.appendChild(config);
      }

      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      document.head.appendChild(script);
    };

    for (const name of EVENTS) window.addEventListener(name, load, { passive: true, once: true });

    return () => {
      for (const name of EVENTS) window.removeEventListener(name, load);
    };
  }, [src, inline]);

  return null;
}
