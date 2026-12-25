"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function RecapReveal({ children, kind }: { children: ReactNode; kind: "process" | "chart" | "quote" | "summary" }) {
  const element = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = element.current;
    if (!node || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={element} className={`recap-reveal recap-reveal--${kind}${visible ? " is-visible" : ""}`}>{children}</div>;
}
