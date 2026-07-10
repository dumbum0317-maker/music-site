"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollInteractions() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let pointerFrame = 0;
    let lastScrollY = window.scrollY;

    const updateScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const scrollingUp = currentScrollY < lastScrollY;
        const maxScroll = root.scrollHeight - window.innerHeight;
        const totalProgress = maxScroll > 0 ? currentScrollY / maxScroll : 0;
        const heroProgress = Math.min(currentScrollY / window.innerHeight, 1);

        root.classList.toggle("is-scrolling-up", scrollingUp);
        root.classList.toggle("is-scrolling-down", !scrollingUp);
        root.style.setProperty("--reveal-offset", scrollingUp ? "-34px" : "38px");
        root.style.setProperty("--scroll-total-progress", totalProgress.toFixed(4));
        root.style.setProperty("--hero-scroll-progress", heroProgress.toFixed(4));
        lastScrollY = currentScrollY;
        frame = 0;
      });
    };

    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      if (pointerFrame) return;

      pointerFrame = window.requestAnimationFrame(() => {
        const x = event.clientX;
        const y = event.clientY;
        const shiftX = ((x / window.innerWidth) - 0.5) * 18;
        const shiftY = ((y / window.innerHeight) - 0.5) * 14;
        const panelShiftX = shiftX * -0.18;
        const panelShiftY = shiftY * -0.16;

        root.classList.add("has-pointer");
        root.style.setProperty("--cursor-x", `${x}px`);
        root.style.setProperty("--cursor-y", `${y}px`);
        root.style.setProperty("--logo-shift-x", `${shiftX.toFixed(2)}px`);
        root.style.setProperty("--logo-shift-y", `${shiftY.toFixed(2)}px`);
        root.style.setProperty("--panel-shift-x", `${panelShiftX.toFixed(2)}px`);
        root.style.setProperty("--panel-shift-y", `${panelShiftY.toFixed(2)}px`);
        pointerFrame = 0;
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.16 },
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      element.classList.remove("is-visible");
      observer.observe(element);
    });

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    window.addEventListener("pointermove", updatePointer, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pointermove", updatePointer);
      observer.disconnect();
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      if (pointerFrame) {
        window.cancelAnimationFrame(pointerFrame);
      }
    };
  }, [pathname]);

  return (
    <>
      <div key={pathname} className="route-transition" aria-hidden="true" />
      <div className="cursor-aura" aria-hidden="true" />
      <div className="cursor-core" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />
      <div className="scroll-rail" aria-hidden="true">
        <span>Scroll</span>
      </div>
    </>
  );
}
