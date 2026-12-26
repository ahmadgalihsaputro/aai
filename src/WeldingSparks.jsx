import { useEffect, useRef } from 'react';

// Adapted from "Particles" by Dillion Verma (Magic UI, MIT) via 21st.dev
// https://21st.dev/@dillionverma/components/particles

const SPARK_COLORS = [
  [220, 242, 255],
  [166, 226, 255],
  [104, 202, 255],
  [64, 172, 255],
  [255, 247, 232],
];

const ORIGIN = { x: 0.745, y: 0.765 };

function spawnSpark(width, height, prime = false) {
  const spreadX = width * 0.022;
  const spreadY = height * 0.02;
  const angle = -Math.PI * (0.14 + Math.random() * 0.72);
  const speed = 26 + Math.random() * Math.random() * 118;
  const x = ORIGIN.x * width + (Math.random() - 0.5) * spreadX;
  const y = ORIGIN.y * height + (Math.random() - 0.5) * spreadY;
  const vx = Math.cos(angle) * speed + 10;
  const vy = Math.sin(angle) * speed;
  const life = 2.4 + Math.random() * 3.4;
  const age = prime ? Math.random() * life : 0;
  return {
    x: x + vx * age,
    y: y + vy * age,
    vx,
    vy,
    radius: 0.55 + Math.random() * 0.9,
    color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
    age,
    life,
    phase: Math.random() * Math.PI * 2,
    flicker: 2.4 + Math.random() * 4.2,
  };
}

export default function WeldingSparks({ paused = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let sparks = [];
    let frame = 0;
    let last = 0;
    let time = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(38, Math.max(14, (width * height) / 34000)));
      sparks = Array.from({ length: count }, () => spawnSpark(width, height, true));
    };

    const draw = (dt) => {
      time += dt;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      const ox = ORIGIN.x * width;
      const oy = ORIGIN.y * height;
      const glowRadius = Math.max(width, height) * 0.032;
      const flicker = 0.075 + 0.03 * Math.sin(time * 9.4) + 0.015 * Math.sin(time * 21.7 + 1.4);
      const glow = ctx.createRadialGradient(ox, oy, 0, ox, oy, glowRadius);
      glow.addColorStop(0, `rgba(224, 245, 255, ${flicker * 2.1})`);
      glow.addColorStop(0.32, `rgba(92, 196, 255, ${flicker * 1.15})`);
      glow.addColorStop(1, 'rgba(0, 130, 198, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(ox, oy, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < sparks.length; i += 1) {
        const spark = sparks[i];
        spark.age += dt;
        if (spark.age >= spark.life) {
          sparks[i] = spawnSpark(width, height);
          continue;
        }

        spark.vy += 16 * dt;
        spark.vx *= 1 - 0.16 * dt;
        spark.vy *= 1 - 0.08 * dt;
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;

        const fadeIn = Math.min(1, spark.age / 0.35);
        const fadeOut = Math.min(1, (spark.life - spark.age) / 1.4);
        const twinkle = 0.35 + 0.65 * Math.sin(spark.age * spark.flicker + spark.phase) ** 2;
        const alpha = Math.max(0, fadeIn * fadeOut * twinkle);
        const [r, g, b] = spark.color;

        const tail = 0.075 + Math.min(0.09, Math.hypot(spark.vx, spark.vy) * 0.00055);
        const tx = spark.x - spark.vx * tail;
        const ty = spark.y - spark.vy * tail;

        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.16})`;
        ctx.lineWidth = spark.radius * 3.2;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(spark.x, spark.y);
        ctx.stroke();

        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.88})`;
        ctx.lineWidth = spark.radius;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(spark.x, spark.y);
        ctx.stroke();

        if (alpha > 0.55) {
          ctx.fillStyle = `rgba(245, 252, 255, ${alpha * 0.85})`;
          ctx.beginPath();
          ctx.arc(spark.x, spark.y, spark.radius * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const shouldRun = () => visible && !document.hidden && !reduce.matches && !paused;

    const loop = (now) => {
      frame = 0;
      if (!shouldRun()) return;
      if (!last) last = now;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(dt);
      frame = requestAnimationFrame(loop);
    };

    const sync = () => {
      if (shouldRun()) {
        if (!frame) {
          last = 0;
          frame = requestAnimationFrame(loop);
        }
        return;
      }
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      if (reduce.matches) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );
    visibilityObserver.observe(canvas);

    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    sync();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduce.removeEventListener('change', sync);
    };
  }, [paused]);

  return <canvas ref={canvasRef} className="hero__sparks" aria-hidden="true" />;
}
