// Event-driven confetti: the animation loop only runs while particles are alive.
type P = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; c: string; life: number; shape: 0 | 1 };
const COLORS = ["#f5c46b", "#ff7eb6", "#b88cff", "#ffd9ec", "#fff3d1"];
let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let parts: P[] = [];
let running = false;

function reduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ensure() {
  if (canvas) return;
  canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "fixed", inset: "0", pointerEvents: "none", zIndex: "60" });
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
  const resize = () => {
    if (!canvas) return;
    const d = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * d;
    canvas.height = innerHeight * d;
    canvas.style.width = innerWidth + "px";
    canvas.style.height = innerHeight + "px";
    ctx?.setTransform(d, 0, 0, d, 0, 0);
  };
  resize();
  addEventListener("resize", resize);
}
function tick() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter((p) => p.life > 0 && p.y < innerHeight + 40);
  for (const p of parts) {
    p.vy += 0.18; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 1;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life / 40);
    ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c;
    if (p.shape === 0) ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
    else { ctx.beginPath(); ctx.arc(0, 0, p.r * 0.7, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  if (parts.length) requestAnimationFrame(tick);
  else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}
export function burst(x: number, y: number, count = 60, spread = 1) {
  if (typeof window === "undefined") return;
  ensure();
  const n = reduced() ? Math.min(12, count) : count;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = (Math.random() * 7 + 3) * spread;
    parts.push({
      x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, r: Math.random() * 4 + 3,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
      c: COLORS[i % COLORS.length] ?? "#fff", life: reduced() ? 50 : 110 + Math.random() * 60,
      shape: Math.random() > 0.5 ? 0 : 1,
    });
  }
  if (!running) { running = true; requestAnimationFrame(tick); }
}
export function rain() {
  if (typeof window === "undefined") return;
  for (let i = 0; i < 5; i++) burst((innerWidth / 6) * (i + 1), innerHeight * 0.25, 40, 1.2);
}
