import { useEffect, useRef, useMemo } from 'react';
import { getTheme } from '../styles/moodThemes';

interface Particle {
  x:         number;
  y:         number;
  size:      number;
  speedY:    number;
  speedX:    number;
  opacity:   number;
  life:      number;   // 0–1 progress
  maxLife:   number;   // frames
  shape:     'circle' | 'dot' | 'star';
}

interface Props { mood: string }

function createParticle(canvas: HTMLCanvasElement): Particle {
  return {
    x:       Math.random() * canvas.width,
    y:       canvas.height + Math.random() * 100,
    size:    1 + Math.random() * 2.5,
    speedY:  0.3 + Math.random() * 0.7,
    speedX:  (Math.random() - 0.5) * 0.4,
    opacity: 0,
    life:    0,
    maxLife: 200 + Math.random() * 300,
    shape:   Math.random() > 0.85 ? 'star' : Math.random() > 0.6 ? 'dot' : 'circle',
  };
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  const spikes = 4;
  const inner = r * 0.4;
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(x + Math.cos(rot) * r,     y + Math.sin(rot) * r);
    rot += step;
    ctx.lineTo(x + Math.cos(rot) * inner, y + Math.sin(rot) * inner);
    rot += step;
  }
  ctx.lineTo(x, y - r);
  ctx.closePath();
  ctx.fill();
}

export default function AmbientParticles({ mood }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme     = useMemo(() => getTheme(mood), [mood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx   = canvas.getContext('2d');
    if (!ctx)   return;

    let animId: number;
    const particles: Particle[] = [];
    const MAX = theme.particleCount;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed initial particles spread across screen
    for (let i = 0; i < MAX; i++) {
      const p    = createParticle(canvas);
      p.y        = Math.random() * canvas.height; // spread vertically at start
      p.life     = Math.random() * p.maxLife;
      particles.push(p);
    }

    // Parse color from theme
    const colorBase = theme.particleColor; // e.g. "rgba(103,232,249,0.6)"

    function tick() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      // Maintain count
      while (particles.length < MAX) particles.push(createParticle(canvas!));

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.y    -= p.speedY;
        p.x    += p.speedX;

        const progress = p.life / p.maxLife;
        p.opacity = progress < 0.15
          ? progress / 0.15
          : progress > 0.8
            ? (1 - progress) / 0.2
            : 1;

        // Extract rgba and inject opacity
        const alpha  = p.opacity * 0.8;
        const colorStr = colorBase.replace(/[\d.]+\)$/, `${alpha.toFixed(2)})`);
        ctx!.fillStyle = colorStr;

        if (p.shape === 'star' && p.size > 1.8) {
          drawStar(ctx!, p.x, p.y, p.size * 1.6);
        } else {
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx!.fill();
        }

        // Soft glow for larger particles
        if (p.size > 2) {
          const g = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
          g.addColorStop(0,   colorBase.replace(/[\d.]+\)$/, `${(alpha * 0.5).toFixed(2)})`));
          g.addColorStop(1,   'transparent');
          ctx!.fillStyle = g;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
          ctx!.fill();
        }

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mood, theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 2 }}
    />
  );
}