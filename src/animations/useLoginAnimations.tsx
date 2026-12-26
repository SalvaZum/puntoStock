import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function useLoginAnimations() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const q = gsap.utils.selector(root);
      const left = q("section")[0] as HTMLElement;
      const content = left.firstElementChild as HTMLElement;
      const button = q("button")[0] as HTMLElement;
      const form = q("form")[0] as HTMLElement;

      // ───────────── Preparación del panel izquierdo ─────────────
      gsap.set(left, { position: "relative", overflow: "hidden" });
      gsap.set(content, { position: "relative", zIndex: 1 });

      // Orbes decorativos (se crean por JS y se limpian al desmontar)
      const orbConfigs = [
        { color: "#3b82f6", size: 320, top: "-8%", left: "-10%", depth: 40 },
        { color: "#6366f1", size: 260, top: "55%", left: "60%", depth: -60 },
        { color: "#22d3ee", size: 180, top: "75%", left: "-5%", depth: 80 },
      ];

      const orbs = orbConfigs.map((cfg) => {
        const orb = document.createElement("div");
        Object.assign(orb.style, {
          position: "absolute",
          width: `${cfg.size}px`,
          height: `${cfg.size}px`,
          top: cfg.top,
          left: cfg.left,
          borderRadius: "50%",
          background: cfg.color,
          filter: "blur(70px)",
          opacity: "0.35",
          pointerEvents: "none",
          zIndex: "0",
        });
        left.prepend(orb);
        return orb;
      });

      // ───────────── Timeline de entrada ─────────────
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(left, {
        clipPath: "inset(0 100% 0 0)",
        duration: 1.1,
        ease: "power4.inOut",
      })
        .from(
          orbs,
          {
            scale: 0,
            opacity: 0,
            duration: 1.4,
            stagger: 0.15,
            ease: "elastic.out(1, 0.6)",
          },
          "<0.3"
        )
        .from("h1", { y: -20, opacity: 0, letterSpacing: "0.5em", duration: 0.9 }, "-=0.9")
        .from("h2", { y: 40, opacity: 0, duration: 0.8 }, "-=0.6")
        .from("h2 span", { y: 30, opacity: 0, duration: 0.8 }, "-=0.55")
        .from("p", { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
        // Lado derecho
        .from("h3", { y: -30, opacity: 0, duration: 0.7 }, 0.5)
        .from(
          "form > div",
          { y: 30, opacity: 0, duration: 0.7, stagger: 0.12 },
          "-=0.4"
        )
        .from(
          button,
          { y: 20, opacity: 0, scale: 0.85, duration: 0.7, ease: "back.out(2)" },
          "-=0.3"
        );

      // ───────────── Animaciones en loop ─────────────
      // Los orbes flotan (xPercent/yPercent para no chocar con el parallax)
      orbs.forEach((orb) => {
        gsap.to(orb, {
          xPercent: "random(-18, 18)",
          yPercent: "random(-18, 18)",
          duration: "random(4, 7)",
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          repeatRefresh: true,
        });
      });

      // Pulso suave en el botón, arranca cuando termina la intro
      gsap.fromTo(
        button,
        { boxShadow: "0 0 0 0 rgba(37, 99, 235, 0.5)" },
        {
          boxShadow: "0 0 0 14px rgba(37, 99, 235, 0)",
          duration: 1.8,
          ease: "power2.out",
          repeat: -1,
          delay: 2.5,
        }
      );

      // ───────────── Parallax con el mouse (panel izquierdo) ─────────────
      const movers = orbs.map((orb, i) => ({
        x: gsap.quickTo(orb, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(orb, "y", { duration: 0.9, ease: "power3.out" }),
        depth: orbConfigs[i].depth,
      }));
      const moveContent = {
        x: gsap.quickTo(content, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(content, "y", { duration: 0.9, ease: "power3.out" }),
      };

      const onMouseMove = (e: MouseEvent) => {
        const r = left.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5; // -0.5 a 0.5
        const ny = (e.clientY - r.top) / r.height - 0.5;
        movers.forEach((m) => {
          m.x(nx * m.depth * 2);
          m.y(ny * m.depth * 2);
        });
        moveContent.x(nx * -12);
        moveContent.y(ny * -12);
      };
      const onMouseLeave = () => {
        movers.forEach((m) => {
          m.x(0);
          m.y(0);
        });
        moveContent.x(0);
        moveContent.y(0);
      };
      left.addEventListener("mousemove", onMouseMove);
      left.addEventListener("mouseleave", onMouseLeave);

      // ───────────── Focus en inputs ─────────────
      const onFocusIn = (e: FocusEvent) => {
        const el = e.target as HTMLElement;
        if (el.tagName !== "INPUT") return;
        gsap.to(el, {
          scale: 1.02,
          borderColor: "#3b82f6",
          boxShadow: "0 0 0 4px rgba(59, 130, 246, 0.25)",
          duration: 0.25,
          ease: "power2.out",
        });
      };
      const onFocusOut = (e: FocusEvent) => {
        const el = e.target as HTMLElement;
        if (el.tagName !== "INPUT") return;
        gsap.to(el, {
          scale: 1,
          borderColor: "#9ca3af", // gray-400
          boxShadow: "0 0 0 0 rgba(59, 130, 246, 0)",
          duration: 0.25,
          ease: "power2.out",
        });
      };
      form.addEventListener("focusin", onFocusIn);
      form.addEventListener("focusout", onFocusOut);

      // ───────────── Hover / click del botón ─────────────
      const to = (scale: number, ease = "power2.out") =>
        gsap.to(button, { scale, duration: 0.25, ease, overwrite: "auto" });
      const onEnter = () => to(1.03);
      const onLeave = () => to(1);
      const onDown = () => to(0.96);
      const onUp = () => to(1.03, "back.out(3)");
      button.addEventListener("mouseenter", onEnter);
      button.addEventListener("mouseleave", onLeave);
      button.addEventListener("mousedown", onDown);
      button.addEventListener("mouseup", onUp);

      // ───────────── Limpieza ─────────────
      return () => {
        left.removeEventListener("mousemove", onMouseMove);
        left.removeEventListener("mouseleave", onMouseLeave);
        form.removeEventListener("focusin", onFocusIn);
        form.removeEventListener("focusout", onFocusOut);
        button.removeEventListener("mouseenter", onEnter);
        button.removeEventListener("mouseleave", onLeave);
        button.removeEventListener("mousedown", onDown);
        button.removeEventListener("mouseup", onUp);
        orbs.forEach((orb) => orb.remove());
      };
    },
    { scope }
  );

  /** Sacude el formulario (ideal para credenciales incorrectas). */
  const shake = () => {
    const form = scope.current?.querySelector("form");
    if (!form) return;
    gsap.fromTo(
      form,
      { x: 0 },
      {
        keyframes: [
          { x: -14, duration: 0.07 },
          { x: 14, duration: 0.07 },
          { x: -10, duration: 0.07 },
          { x: 10, duration: 0.07 },
          { x: -5, duration: 0.07 },
          { x: 0, duration: 0.07 },
        ],
        ease: "power1.inOut",
      }
    );
    gsap.fromTo(
      form.querySelectorAll("input"),
      { borderColor: "#ef4444" },
      { borderColor: "#9ca3af", duration: 1.2, delay: 0.4, overwrite: true }
    );
  };

  return { scope, shake };
}