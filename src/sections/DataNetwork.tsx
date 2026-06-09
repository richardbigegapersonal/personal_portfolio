import { useRef, useEffect, useCallback } from "react";

const TAU = Math.PI * 2;

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  r: number;
  g: number;
  b: number;
  label: string;
  isAnchor: boolean;
}

const MAX_VELOCITY = 0.8;
const CONNECTION_DISTANCE = 100;
const MOUSE_DISTANCE = 150;
const MOUSE_REPULSION = 0.15;
const NODE_RADIUS = 2.5;
const ANCHOR_RADIUS = 5;
const ATTRACTION_STRENGTH = 0.008;
const ATTRACTION_RANGE = 250;

const ANCHOR_COLORS = [
  { r: 125, g: 211, b: 252 }, // cyan #7DD3FC
  { r: 245, g: 158, b: 11 }, // amber #F59E0B
  { r: 192, g: 132, b: 252 }, // purple #C084FC
];

const ANCHOR_LABELS = ["Churn & Retention", "NLP & Forecasting", "Agentic AI"];

function assignNodeColor(node: Node, anchors: Node[]) {
  let minDist = Infinity;
  let nearestIdx = 0;
  for (let i = 0; i < anchors.length; i++) {
    const dx = anchors[i].x - node.x;
    const dy = anchors[i].y - node.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < minDist) {
      minDist = dist;
      nearestIdx = i;
    }
  }
  const base = ANCHOR_COLORS[nearestIdx];
  const alphaBoost = Math.max(0, 1 - minDist / 600);
  node.r = base.r;
  node.g = base.g;
  node.b = base.b;
  // Slight brightness boost for nodes closer to their anchor
  const factor = 0.8 + alphaBoost * 0.2;
  node.r = Math.min(255, Math.round(base.r * factor + 10));
  node.g = Math.min(255, Math.round(base.g * factor + 10));
  node.b = Math.min(255, Math.round(base.b * factor + 10));
}

export default function DataNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const nodesRef = useRef<Node[]>([]);
  const anchorsRef = useRef<Node[]>([]);

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = container.clientWidth;
    const h = container.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const count = w < 768 ? 60 : w < 1024 ? 100 : 160;
    const centerX = w / 2;
    const centerY = h / 2;
    const orbitR = Math.min(w, h) * 0.25;

    const anchors: Node[] = [];
    const ordinary: Node[] = [];

    for (let i = 0; i < 3; i++) {
      const angle = (TAU * i) / 3;
      anchors.push({
        x: centerX + Math.cos(angle) * orbitR,
        y: centerY + Math.sin(angle) * orbitR,
        vx: 0,
        vy: 0,
        radius: ANCHOR_RADIUS,
        r: 255,
        g: 230,
        b: 180,
        label: ANCHOR_LABELS[i],
        isAnchor: true,
      });
    }
    anchorsRef.current = anchors;

    for (let i = 0; i < count - 3; i++) {
      const node: Node = {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 2 * MAX_VELOCITY,
        vy: (Math.random() - 0.5) * 2 * MAX_VELOCITY,
        radius: NODE_RADIUS,
        r: 125,
        g: 211,
        b: 252,
        label: "",
        isAnchor: false,
      };
      assignNodeColor(node, anchors);
      ordinary.push(node);
    }

    nodesRef.current = [...ordinary, ...anchors];
  }, []);

  useEffect(() => {
    init();

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getCanvasLocal = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (clientX - rect.left) * (canvas.width / dpr / rect.width),
        y: (clientY - rect.top) * (canvas.height / dpr / rect.height),
      };
    };

    const onMouseMove = (e: MouseEvent) => {
      const pos = getCanvasLocal(e.clientX, e.clientY);
      mouseRef.current = { x: pos.x, y: pos.y, active: true };
    };
    const onMouseLeave = () => {
      mouseRef.current.active = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const pos = getCanvasLocal(e.touches[0].clientX, e.touches[0].clientY);
        mouseRef.current = { x: pos.x, y: pos.y, active: true };
      }
    };
    const onTouchEnd = () => {
      mouseRef.current.active = false;
    };

    canvas.addEventListener("mousemove", onMouseMove, { passive: true });
    canvas.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchend", onTouchEnd);

    const frame = () => {
      if (!running) return;

      const w = container.clientWidth;
      const h = container.clientHeight;
      const anchors = anchorsRef.current;
      const allNodes = nodesRef.current;
      const ordinaryNodes = allNodes.filter((n) => !n.isAnchor);
      const mouse = mouseRef.current;
      const time = performance.now() / 1000;

      // Update anchor positions (Lissajous orbits)
      const centerX = w / 2;
      const centerY = h / 2;
      const orbitRadiusX = w * 0.3;
      const orbitRadiusY = h * 0.25;

      for (let i = 0; i < anchors.length; i++) {
        const freqX = 0.15 + i * 0.05;
        const freqY = 0.12 + i * 0.04;
        const phaseX = i * 2.094;
        const phaseY = i * 1.571;
        anchors[i].x = centerX + Math.cos(time * freqX + phaseX) * orbitRadiusX;
        anchors[i].y = centerY + Math.sin(time * freqY + phaseY) * orbitRadiusY;
      }

      // Update ordinary nodes
      for (let i = 0; i < ordinaryNodes.length; i++) {
        const node = ordinaryNodes[i];

        // Find nearest anchor
        let minDist = Infinity;
        let nearestAnchor = anchors[0];
        for (let j = 0; j < anchors.length; j++) {
          const dx = anchors[j].x - node.x;
          const dy = anchors[j].y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < minDist) {
            minDist = dist;
            nearestAnchor = anchors[j];
          }
        }

        // Apply gravitational attraction
        if (minDist < ATTRACTION_RANGE && minDist > 0) {
          const force = ATTRACTION_STRENGTH * (1 - minDist / ATTRACTION_RANGE);
          node.vx += ((nearestAnchor.x - node.x) / minDist) * force;
          node.vy += ((nearestAnchor.y - node.y) / minDist) * force;
        }

        // Clamp velocity
        const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
        if (speed > MAX_VELOCITY) {
          node.vx = (node.vx / speed) * MAX_VELOCITY;
          node.vy = (node.vy / speed) * MAX_VELOCITY;
        }

        // Update position
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off edges
        if (node.x < 0 || node.x > w) {
          node.vx *= -1;
          node.x = Math.max(0, Math.min(w, node.x));
        }
        if (node.y < 0 || node.y > h) {
          node.vy *= -1;
          node.y = Math.max(0, Math.min(h, node.y));
        }

        // Re-assign color
        assignNodeColor(node, anchors);

        // Mouse repulsion
        if (mouse.active) {
          const mdx = node.x - mouse.x;
          const mdy = node.y - mouse.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < MOUSE_DISTANCE && mDist > 0) {
            const force = MOUSE_REPULSION * (1 - mDist / MOUSE_DISTANCE);
            node.vx += (mdx / mDist) * force;
            node.vy += (mdy / mDist) * force;
          }
        }
      }

      // Render
      ctx.clearRect(0, 0, w, h);

      // Pass 1: Edges (additive blending)
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < allNodes.length; i++) {
        for (let j = i + 1; j < allNodes.length; j++) {
          const dx = allNodes[i].x - allNodes[j].x;
          const dy = allNodes[i].y - allNodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DISTANCE) {
            const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.5;
            const r = Math.round((allNodes[i].r + allNodes[j].r) / 2);
            const g = Math.round((allNodes[i].g + allNodes[j].g) / 2);
            const b = Math.round((allNodes[i].b + allNodes[j].b) / 2);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
            ctx.lineWidth = (1 - dist / CONNECTION_DISTANCE) * 2;
            ctx.beginPath();
            ctx.moveTo(allNodes[i].x, allNodes[i].y);
            ctx.lineTo(allNodes[j].x, allNodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Pass 2: Nodes (normal blending)
      ctx.globalCompositeOperation = "source-over";

      // Ordinary nodes
      for (let i = 0; i < ordinaryNodes.length; i++) {
        const node = ordinaryNodes[i];
        const glowR = node.radius * 4;
        const grad = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, glowR);
        grad.addColorStop(0, `rgba(${node.r}, ${node.g}, ${node.b}, 0.8)`);
        grad.addColorStop(1, `rgba(${node.r}, ${node.g}, ${node.b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(node.x, node.y, glowR, 0, TAU);
        ctx.fill();

        ctx.fillStyle = `rgba(${node.r}, ${node.g}, ${node.b}, 1)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, TAU);
        ctx.fill();
      }

      // Anchor nodes (on top)
      for (let i = 0; i < anchors.length; i++) {
        const anchor = anchors[i];
        const glowR = anchor.radius * 6;
        const grad = ctx.createRadialGradient(anchor.x, anchor.y, 0, anchor.x, anchor.y, glowR);
        grad.addColorStop(0, "rgba(255, 230, 180, 0.9)");
        grad.addColorStop(1, "rgba(255, 230, 180, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(anchor.x, anchor.y, glowR, 0, TAU);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 230, 180, 1)";
        ctx.beginPath();
        ctx.arc(anchor.x, anchor.y, anchor.radius, 0, TAU);
        ctx.fill();

        if (anchor.label) {
          ctx.font = "12px Inter, system-ui, sans-serif";
          ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
          ctx.textAlign = "center";
          ctx.fillText(anchor.label, anchor.x, anchor.y + glowR + 14);
        }
      }

      animRef.current = requestAnimationFrame(frame);
    };

    animRef.current = requestAnimationFrame(frame);

    const onResize = () => {
      init();
    };
    window.addEventListener("resize", onResize);

    // IntersectionObserver to pause when offscreen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !running) {
            running = true;
            animRef.current = requestAnimationFrame(frame);
          } else if (!entry.isIntersecting && running) {
            running = false;
            cancelAnimationFrame(animRef.current);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    return () => {
      running = false;
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [init]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden" style={{ background: "#0F1923" }}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Animated data network visualization representing data science operating system"
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}
