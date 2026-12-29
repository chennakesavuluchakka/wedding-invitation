import { useEffect } from "react";

export function useReveal(active: boolean) {
  useEffect(() => {
    if (!active || !("IntersectionObserver" in window)) return;
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-reveal", "shown");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    items.forEach((el) => {
      el.setAttribute("data-reveal", "hidden");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [active]);
}
