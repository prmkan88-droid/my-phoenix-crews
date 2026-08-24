import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  maxOpacity: number;
  fadeSpeed: number;
  color: string;
  hue: number;
  swayAmplitude: number;
  swaySpeed: number;
  swayOffset: number;
}

export const EmberCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const mouse = { x: -1000, y: -1000, active: false };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const particles: Particle[] = [];
    const particleCount = Math.min(Math.floor((width * height) / 12000), 120);

    const colors = [
      '#FF6B35', // Flame Orange
      '#D4AF37', // Promethean Gold
      '#FFA500', // Amber Gold
      '#FF4500', // Deep Flame
      '#E2C372', // Bright Gold
    ];

    const createParticle = (initialY?: number): Particle => {
      const maxOp = Math.random() * 0.7 + 0.3;
      return {
        x: Math.random() * width,
        y: initialY !== undefined ? initialY : height + Math.random() * 50,
        size: Math.random() * 2.8 + 0.8,
        speedY: Math.random() * 0.9 + 0.35,
        speedX: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * maxOp,
        maxOpacity: maxOp,
        fadeSpeed: Math.random() * 0.006 + 0.002,
        color: colors[Math.floor(Math.random() * colors.length)],
        hue: Math.random() * 20 + 25,
        swayAmplitude: Math.random() * 1.5 + 0.5,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayOffset: Math.random() * Math.PI * 2,
      };
    };

    // Initialize particles across full screen
    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle(Math.random() * height));
    }

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Render living embers
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Lateral sway with sine wave
        p.x += Math.sin(time * p.swaySpeed + p.swayOffset) * p.swayAmplitude * 0.4 + p.speedX;
        p.y -= p.speedY;

        // Interactive mouse push
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120 && dist > 0) {
            const force = (120 - dist) / 120;
            p.x += (dx / dist) * force * 2.5;
            p.y += (dy / dist) * force * 2.5;
            p.opacity = Math.min(p.opacity + 0.2, 1);
          }
        }

        // Fade in and out
        if (p.y > height * 0.85) {
          p.opacity = Math.min(p.opacity + p.fadeSpeed * 2, p.maxOpacity);
        } else if (p.y < height * 0.25) {
          p.opacity = Math.max(p.opacity - p.fadeSpeed * 1.5, 0);
        }

        // Reset if off-screen or faded
        if (p.y < -20 || p.x < -20 || p.x > width + 20 || p.opacity <= 0) {
          particles[i] = createParticle();
          continue;
        }

        // Draw particle glow
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.shadowBlur = p.size * 6;
        ctx.shadowColor = p.color;
        ctx.fill();

        // Core bright center
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = p.opacity * 0.85;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 block"
      style={{ margin: 0, padding: 0 }}
    />
  );
};
