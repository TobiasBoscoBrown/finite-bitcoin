import { useEffect, useRef } from 'react';

type Props = {
  /** density multiplier for node count */
  density?: number;
  /** opacity ceiling of the whole motif */
  intensity?: number;
  className?: string;
};

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  /** is this a brighter "hub" node */
  hub: boolean;
};

/**
 * The recurring Finite network motif: slow-drifting connected nodes that
 * represent how capital, infrastructure, energy, talent and intelligence
 * flow through the Bitcoin ecosystem. Rendered on a canvas for calm,
 * GPU-friendly motion. Respects prefers-reduced-motion.
 */
export default function NetworkMotif({ density = 1, intensity = 1, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const orange = '247, 147, 26';

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const base = Math.round((width * height) / 26000);
      const count = Math.max(14, Math.min(70, Math.round(base * density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.3 + 0.6,
        hub: Math.random() > 0.84,
      }));
    };

    const linkDist = () => Math.min(180, Math.max(120, width / 8));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxD = linkDist();

      // links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < maxD) {
            const alpha = (1 - d / maxD) * 0.32 * intensity;
            ctx.strokeStyle = `rgba(${orange}, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        const glow = n.hub ? 0.9 : 0.55;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * (n.hub ? 1.9 : 1), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${orange}, ${glow * intensity})`;
        ctx.fill();
        if (n.hub) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${orange}, ${0.06 * intensity})`;
          ctx.fill();
        }
      }
    };

    const step = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }
      draw();
      raf = window.requestAnimationFrame(step);
    };

    build();
    if (reduce) {
      draw();
    } else {
      raf = window.requestAnimationFrame(step);
    }

    const onResize = () => {
      window.cancelAnimationFrame(raf);
      build();
      if (reduce) draw();
      else raf = window.requestAnimationFrame(step);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [density, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}
