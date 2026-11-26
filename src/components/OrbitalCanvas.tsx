import {Pause, Play, RotateCcw} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';

export type OrbitMode = 'lemniscate' | 'ring' | 'vortex';
export type PaletteMode = 'monochrome' | 'cinnabar' | 'depth';

interface ParticleShape {
  oy: number;
  R: number;
  t: number;
  d: number;
  baseColor: string;
  isAccent: boolean;
  speedMul: number;
  repelX: number;
  repelY: number;
}

const DEFAULT_PALETTE = ['#e7e7e7', '#595959', '#959595'] as const;
const HERO_IMAGE_SRC = `${import.meta.env.BASE_URL}assets/aistudio/img_deb59f77.png`;

function createParticle(index: number): ParticleShape {
  return {
    oy: (Math.random() * 100 - 50) - 50,
    R: 300 + Math.random() * 50,
    t: Math.random() * 360,
    d: 8 + Math.random() * 17,
    baseColor: DEFAULT_PALETTE[Math.floor(Math.random() * DEFAULT_PALETTE.length)],
    isAccent: index % 9 === 0,
    speedMul: 0.92 + Math.random() * 0.16,
    repelX: 0,
    repelY: 0,
  };
}

export function OrbitalCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const [orbitMode, setOrbitMode] = useState<OrbitMode>('lemniscate');
  const [paletteMode, setPaletteMode] = useState<PaletteMode>('monochrome');
  const [speed, setSpeed] = useState<number>(1.0);
  const [shapeCount, setShapeCount] = useState<number>(100);
  const [baseTiltX, setBaseTiltX] = useState<number>(5);
  const [imageReady, setImageReady] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

  // Mutable simulation state accessed by RAF loop without restarting canvas
  const configRef = useRef({
    isPlaying,
    orbitMode,
    paletteMode,
    speed,
    shapeCount,
    baseTiltX,
  });

  useEffect(() => {
    configRef.current = {
      isPlaying,
      orbitMode,
      paletteMode,
      speed,
      shapeCount,
      baseTiltX,
    };
  }, [isPlaying, orbitMode, paletteMode, speed, shapeCount, baseTiltX]);

  const interactionRef = useRef({
    pointerX: 0,
    pointerY: 0,
    pointerActive: false,
    isDragging: false,
    lastClientX: 0,
    lastClientY: 0,
    dragTiltX: 0,
    dragTiltY: 0,
    currentTiltX: 5,
    currentTiltY: 0,
    pulseStrength: 0,
  });

  const handleReset = () => {
    setIsPlaying(true);
    setOrbitMode('lemniscate');
    setPaletteMode('monochrome');
    setSpeed(1.0);
    setShapeCount(100);
    setBaseTiltX(5);
    interactionRef.current.dragTiltX = 0;
    interactionRef.current.dragTiltY = 0;
    interactionRef.current.pulseStrength = 1;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: ParticleShape[] = Array.from({length: 180}, (_, i) =>
      createParticle(i),
    );

    const img = new Image();
    img.src = HERO_IMAGE_SRC;
    img.onload = () => {
      setImageReady(true);
      setImageError(false);
    };
    img.onerror = () => {
      setImageError(true);
    };

    let width = container.clientWidth || 640;
    let height = container.clientHeight || 680;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      if (!container || !canvas) return;
      width = Math.max(280, container.clientWidth);
      height = Math.max(360, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const cfg = configRef.current;
      const inter = interactionRef.current;

      // Smoothly damp target X and Y tilt from base slider, drag, and gentle pointer parallax
      const hoverOffsetX = inter.pointerActive ? ((inter.pointerY - height / 2) / height) * -10 : 0;
      const hoverOffsetY = inter.pointerActive ? ((inter.pointerX - width / 2) / width) * 14 : 0;

      const targetTiltX = cfg.baseTiltX + inter.dragTiltX + hoverOffsetX;
      const targetTiltY = inter.dragTiltY + hoverOffsetY;

      const dampFactor = 1 - Math.exp(-8 * dt);
      inter.currentTiltX += (targetTiltX - inter.currentTiltX) * dampFactor;
      inter.currentTiltY += (targetTiltY - inter.currentTiltY) * dampFactor;
      inter.pulseStrength *= Math.exp(-3.5 * dt);

      const radX = (inter.currentTiltX * Math.PI) / 180;
      const radY = (inter.currentTiltY * Math.PI) / 180;
      const cosX = Math.cos(radX);
      const sinX = Math.sin(radX);
      const cosY = Math.cos(radY);
      const sinY = Math.sin(radY);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const minDim = Math.min(width, height);
      const scaleFactor = minDim / 900;
      const fov = 980 * scaleFactor;

      const activeCount = Math.min(cfg.shapeCount, particles.length);
      const stepDeg = cfg.isPlaying ? cfg.speed * dt * 60 : 0;

      interface ProjectedParticle {
        sx: number;
        sy: number;
        zRot: number;
        radius: number;
        color: string;
        alpha: number;
      }

      const behind: ProjectedParticle[] = [];
      const front: ProjectedParticle[] = [];

      for (let i = 0; i < activeCount; i++) {
        const p = particles[i];
        p.t = (p.t + stepDeg * p.speedMul) % 360;
        const tRad = (p.t * Math.PI) / 180;

        // Parametric orbital paths faithful to the p5.js sketch
        const pulseR = p.R * (1 + inter.pulseStrength * 0.14 * Math.sin(tRad * 2));
        let x3d = 0;
        let y3d = 0;
        let z3d = 0;

        if (cfg.orbitMode === 'lemniscate') {
          x3d = pulseR * Math.cos(tRad);
          y3d = p.oy + 50 * Math.sin(tRad * 2);
          z3d = pulseR * Math.sin(tRad);
        } else if (cfg.orbitMode === 'ring') {
          x3d = pulseR * Math.cos(tRad);
          y3d = p.oy * 0.55 + 22 * Math.sin(tRad);
          z3d = pulseR * Math.sin(tRad);
        } else {
          const spiralR = pulseR * (0.76 + 0.24 * Math.sin(tRad * 1.5));
          x3d = spiralR * Math.cos(tRad);
          y3d = p.oy + 88 * Math.cos(tRad * 3);
          z3d = spiralR * Math.sin(tRad);
        }

        // Scale coordinates from 900px design space to live canvas size
        x3d *= scaleFactor;
        y3d *= scaleFactor;
        z3d *= scaleFactor;

        // Apply Y-axis rotation (drag / parallax) then X-axis rotation (rotateX(5) equivalent)
        const xY = x3d * cosY + z3d * sinY;
        const zY = -x3d * sinY + z3d * cosY;

        const yRot = y3d * cosX - zY * sinX;
        const zRot = y3d * sinX + zY * cosX;

        const perspective = fov / Math.max(120, fov - zRot);
        let sx = cx + xY * perspective;
        let sy = cy + yRot * perspective;

        // Gentle cursor repulsion on screen space
        if (inter.pointerActive) {
          const dx = sx - inter.pointerX;
          const dy = sy - inter.pointerY;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 115;
          if (dist > 0.5 && dist < repelRadius) {
            const force = ((repelRadius - dist) / repelRadius) * 26;
            p.repelX += ((dx / dist) * force - p.repelX) * 0.22;
            p.repelY += ((dy / dist) * force - p.repelY) * 0.22;
          } else {
            p.repelX *= 0.88;
            p.repelY *= 0.88;
          }
        } else {
          p.repelX *= 0.88;
          p.repelY *= 0.88;
        }

        sx += p.repelX;
        sy += p.repelY;

        const radius = Math.max(1.5, (p.d * 0.5) * scaleFactor * perspective);

        let fillColor = p.baseColor;
        if (cfg.paletteMode === 'cinnabar' && p.isAccent) {
          fillColor = '#e11d48';
        } else if (cfg.paletteMode === 'depth') {
          fillColor = zRot >= 0 ? '#171717' : '#d4d4d4';
        }

        // Subtle atmospheric depth fade for far back spheres
        const depthNorm = Math.max(-1, Math.min(1, zRot / (360 * scaleFactor)));
        const alpha = cfg.paletteMode === 'depth' ? 0.92 : 0.72 + depthNorm * 0.28;

        const projected: ProjectedParticle = {
          sx,
          sy,
          zRot,
          radius,
          color: fillColor,
          alpha,
        };

        if (zRot < 0) {
          behind.push(projected);
        } else {
          front.push(projected);
        }
      }

      // Sort back-to-front in each layer
      behind.sort((a, b) => a.zRot - b.zRot);
      front.sort((a, b) => a.zRot - b.zRot);

      // 1. Draw particles behind the illustration
      for (let i = 0; i < behind.length; i++) {
        const pt = behind[i];
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Draw central character illustration (dh = min(w, h) * 0.9)
      if (img.complete && img.naturalWidth > 0) {
        const dh = minDim * 0.9;
        const dw = dh * (img.naturalWidth / img.naturalHeight);
        const ix = cx - dw / 2;
        const iy = cy - dh / 2;

        // Subtle grounded contact shadow beneath shoes
        ctx.save();
        const shadowGrad = ctx.createRadialGradient(
          cx,
          iy + dh * 0.965,
          2,
          cx,
          iy + dh * 0.965,
          dw * 0.42,
        );
        shadowGrad.addColorStop(0, 'rgba(23, 23, 23, 0.08)');
        shadowGrad.addColorStop(1, 'rgba(23, 23, 23, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.ellipse(cx, iy + dh * 0.965, dw * 0.42, dh * 0.02, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.drawImage(img, ix, iy, dw, dh);
      }

      // 3. Draw particles in front of the illustration
      for (let i = 0; i < front.length; i++) {
        const pt = front[i];
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const inter = interactionRef.current;
    inter.isDragging = true;
    inter.lastClientX = e.clientX;
    inter.lastClientY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const inter = interactionRef.current;
    inter.pointerX = e.clientX - rect.left;
    inter.pointerY = e.clientY - rect.top;
    inter.pointerActive = true;

    if (inter.isDragging) {
      const dx = e.clientX - inter.lastClientX;
      const dy = e.clientY - inter.lastClientY;
      inter.lastClientX = e.clientX;
      inter.lastClientY = e.clientY;
      inter.dragTiltY = Math.max(-45, Math.min(45, inter.dragTiltY + dx * 0.32));
      inter.dragTiltX = Math.max(-30, Math.min(30, inter.dragTiltX + dy * 0.25));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const inter = interactionRef.current;
    if (inter.isDragging) {
      inter.isDragging = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
    }
  };

  const handleCanvasClick = () => {
    interactionRef.current.pulseStrength = 0.85;
  };

  return (
    <div className="flex flex-col w-full h-full">
      {/* Unobstructed 3D Orbital Stage */}
      <div
        ref={containerRef}
        className="relative w-full h-[500px] sm:h-[580px] lg:h-[640px] bg-white border border-neutral-200 rounded-2xl overflow-hidden select-none"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            interactionRef.current.pointerActive = false;
            interactionRef.current.isDragging = false;
          }}
          onClick={handleCanvasClick}
          aria-label="Simulación interactiva 3D de partículas orbitando alrededor de la ilustración central"
          className="block w-full h-full cursor-grab active:cursor-grabbing touch-none"
        />

        {!imageReady && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-xs font-mono text-neutral-400">
              Cargando ilustración orbital...
            </span>
          </div>
        )}

        {imageError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
            <p className="text-sm font-medium text-neutral-700">
              No se pudo cargar la ilustración central
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              La simulación de partículas continúa activa.
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-neutral-500">
          <span>Arrastra para rotar · Pulsa para expandir onda</span>
          <span className="tabular-nums hidden sm:inline">
            {shapeCount} partículas · {orbitMode === 'lemniscate' ? 'Órbita 8' : orbitMode === 'ring' ? 'Anillo' : 'Espiral'}
          </span>
        </div>
      </div>

      {/* Compact Control Dock Below Stage (Zero Occlusion) */}
      <div className="mt-3 p-3.5 bg-neutral-50 border border-neutral-200 rounded-xl flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#171717] text-white hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pausar' : 'Reanudar'}</span>
            </button>

            <div className="flex items-center p-0.5 bg-neutral-200/70 rounded-lg">
              {(
                [
                  {id: 'lemniscate', label: 'Órbita 8'},
                  {id: 'ring', label: 'Anillo'},
                  {id: 'vortex', label: 'Espiral'},
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setOrbitMode(mode.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    orbitMode === mode.id
                      ? 'bg-white text-[#171717] shadow-xs'
                      : 'text-neutral-600 hover:text-[#171717]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex items-center p-0.5 bg-neutral-200/70 rounded-lg">
              {(
                [
                  {id: 'monochrome', label: 'Monocromo'},
                  {id: 'cinnabar', label: 'Bermellón'},
                  {id: 'depth', label: 'Eje Z'},
                ] as const
              ).map((pal) => (
                <button
                  key={pal.id}
                  type="button"
                  onClick={() => setPaletteMode(pal.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    paletteMode === pal.id
                      ? 'bg-white text-[#171717] shadow-xs'
                      : 'text-neutral-600 hover:text-[#171717]'
                  }`}
                >
                  {pal.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleReset}
              title="Restablecer parámetros orbitales"
              aria-label="Restablecer parámetros orbitales"
              className="p-1.5 rounded-lg border border-neutral-200 bg-white text-neutral-600 hover:text-[#171717] hover:border-neutral-300 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 border-t border-neutral-200/80">
          <label className="flex flex-col gap-1.5">
            <span className="flex items-center justify-between text-[11px] text-neutral-600">
              <span>Velocidad</span>
              <span className="font-mono tabular-nums text-[#171717]">{speed.toFixed(1)}×</span>
            </span>
            <input
              type="range"
              min={0.2}
              max={2.6}
              step={0.1}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="ink-slider w-full"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="flex items-center justify-between text-[11px] text-neutral-600">
              <span>Partículas</span>
              <span className="font-mono tabular-nums text-[#171717]">{shapeCount}</span>
            </span>
            <input
              type="range"
              min={30}
              max={180}
              step={5}
              value={shapeCount}
              onChange={(e) => setShapeCount(Number(e.target.value))}
              className="ink-slider w-full"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="flex items-center justify-between text-[11px] text-neutral-600">
              <span>Inclinación X</span>
              <span className="font-mono tabular-nums text-[#171717]">{baseTiltX}°</span>
            </span>
            <input
              type="range"
              min={-25}
              max={25}
              step={1}
              value={baseTiltX}
              onChange={(e) => setBaseTiltX(Number(e.target.value))}
              className="ink-slider w-full"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
