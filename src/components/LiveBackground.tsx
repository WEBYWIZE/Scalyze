import { useEffect, useRef } from "react";

interface LiveBackgroundProps {
  isDark: boolean;
}

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  hue: "royal" | "sky" | "indigo";
}

export default function LiveBackground({ isDark }: LiveBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);

    const mouse = { x: -9999, y: -9999, active: false };

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    const hues: Array<NodeParticle["hue"]> = ["royal", "sky", "indigo"];
    const isMobile = width < 768;
    const count = isMobile
      ? Math.min(Math.max(Math.floor((width * height) / 26000), 18), 28)
      : Math.min(Math.max(Math.floor((width * height) / 21000), 34), 72);

    const nodes: NodeParticle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isMobile ? 0.32 : 0.42),
      vy: (Math.random() - 0.5) * (isMobile ? 0.32 : 0.42),
      radius: Math.random() * 1.7 + 1.05,
      phase: Math.random() * Math.PI * 2,
      hue: hues[idx % hues.length],
    }));

    const handleResize = () => {
      setCanvasSize();
      for (const node of nodes) {
        if (node.x > width) node.x = Math.random() * width;
        if (node.y > height) node.y = Math.random() * height;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", handleResize);
    if (!isCoarsePointer) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("mouseleave", handleMouseLeave);
    }

    let t = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Base Canvas Fill
      ctx.fillStyle = isDark ? "#060A17" : "#F7F9FF";
      ctx.fillRect(0, 0, width, height);

      // 2. Smoothly drifting harmonic ambient orbs
      const orbConfigs = isDark
        ? [
            {
              cx: width * (0.22 + Math.sin(t * 0.00055) * 0.1),
              cy: height * (0.26 + Math.cos(t * 0.00045) * 0.1),
              r: Math.max(width, height) * 0.4,
              color: "rgba(37, 99, 235, 0.18)",
            },
            {
              cx: width * (0.78 + Math.cos(t * 0.0005) * 0.09),
              cy: height * (0.7 + Math.sin(t * 0.0004) * 0.1),
              r: Math.max(width, height) * 0.38,
              color: "rgba(56, 189, 248, 0.11)",
            },
            {
              cx: width * (0.5 + Math.sin(t * 0.00035 + 1.5) * 0.12),
              cy: height * (0.16 + Math.cos(t * 0.00038) * 0.08),
              r: Math.max(width, height) * 0.34,
              color: "rgba(99, 102, 241, 0.13)",
            },
          ]
        : [
            {
              cx: width * (0.2 + Math.sin(t * 0.00055) * 0.11),
              cy: height * (0.24 + Math.cos(t * 0.00045) * 0.1),
              r: Math.max(width, height) * 0.42,
              color: "rgba(199, 210, 254, 0.48)",
            },
            {
              cx: width * (0.8 + Math.cos(t * 0.0005) * 0.1),
              cy: height * (0.72 + Math.sin(t * 0.00042) * 0.1),
              r: Math.max(width, height) * 0.42,
              color: "rgba(191, 219, 254, 0.44)",
            },
            {
              cx: width * (0.52 + Math.sin(t * 0.0004 + 1.2) * 0.12),
              cy: height * (0.45 + Math.cos(t * 0.00038) * 0.1),
              r: Math.max(width, height) * 0.34,
              color: "rgba(187, 247, 208, 0.30)",
            },
          ];

      for (const orb of orbConfigs) {
        const grad = ctx.createRadialGradient(orb.cx, orb.cy, 0, orb.cx, orb.cy, orb.r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Update & draw floating constellation nodes + smooth connections
      const linkDist = width < 768 ? 115 : 155;
      const mouseDist = 185;

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += 0.02;

          // Subtle pointer attraction/glide
          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < mouseDist * mouseDist && distSq > 400) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / mouseDist) * 0.014;
              p.x += dx * pull;
              p.y += dy * pull;
            }
          }

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Draw node connections
        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < linkDist) {
            const opacity = (1 - dist / linkDist) * (isDark ? 0.24 : 0.16);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isDark
              ? `rgba(96, 165, 250, ${opacity})`
              : `rgba(26, 75, 255, ${opacity})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Draw pointer link if close
        if (mouse.active) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < mouseDist) {
            const mOpacity = (1 - mdist / mouseDist) * (isDark ? 0.34 : 0.24);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = isDark
              ? `rgba(56, 189, 248, ${mOpacity})`
              : `rgba(26, 75, 255, ${mOpacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw softly pulsing node dot
        const pulse = 0.85 + Math.sin(p.phase) * 0.2;
        const r = p.radius * pulse;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);

        if (isDark) {
          ctx.fillStyle =
            p.hue === "sky"
              ? "rgba(56, 189, 248, 0.58)"
              : p.hue === "indigo"
              ? "rgba(129, 140, 248, 0.54)"
              : "rgba(96, 165, 250, 0.65)";
        } else {
          ctx.fillStyle =
            p.hue === "sky"
              ? "rgba(2, 132, 199, 0.32)"
              : p.hue === "indigo"
              ? "rgba(99, 102, 241, 0.30)"
              : "rgba(26, 75, 255, 0.36)";
        }
        ctx.fill();
      }
    };

    const animate = () => {
      t += 16;
      drawFrame();
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (!isCoarsePointer) {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseleave", handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none w-full h-full block"
    />
  );
}
