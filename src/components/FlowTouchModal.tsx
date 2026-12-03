import { useEffect, useRef, useState } from 'react';
import { Compass, Sparkles, Waves, X } from 'lucide-react';

interface FlowTouchModalProps {
  mode: 'flowtouch' | 'coastal' | null;
  onClose: () => void;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export function FlowTouchModal({ mode, onClose }: FlowTouchModalProps) {
  const [kombuchaActive, setKombuchaActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ripplesRef = useRef<Ripple[]>([]);

  useEffect(() => {
    if (mode !== 'flowtouch') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k') {
        setKombuchaActive((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mode]);

  useEffect(() => {
    if (mode !== 'flowtouch') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const bubbles = Array.from({ length: 27 }, (_, i) => ({
      x: ((i * 73) % 640),
      y: ((i * 41) % 320),
      r: 2 + (i % 4) * 1.4,
      speed: 0.4 + (i % 5) * 0.2,
    }));

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = kombuchaActive ? '#1C140A' : '#0D171A';
      ctx.fillRect(0, 0, w, h);

      // Draw harmonic fluid ribbons (multiples of 3 layers)
      const layers = 9;
      for (let l = 0; l < layers; l++) {
        ctx.beginPath();
        const baseY = h * 0.25 + (l / layers) * (h * 0.55);
        for (let x = 0; x <= w; x += 6) {
          const wave =
            Math.sin(x * 0.015 + t * (0.9 + l * 0.08) + l * 0.6) * (14 + l * 1.6) +
            Math.cos(x * 0.008 - t * 0.6) * 8;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = kombuchaActive
          ? `rgba(217, 146, 48, ${0.18 + (l / layers) * 0.45})`
          : `rgba(27, 166, 166, ${0.16 + (l / layers) * 0.42})`;
        ctx.lineWidth = l % 3 === 0 ? 2 : 1;
        ctx.stroke();
      }

      // Kombucha effervescence easter egg bubbles
      if (kombuchaActive) {
        bubbles.forEach((b) => {
          b.y -= b.speed;
          if (b.y < -10) b.y = h + 10;
          ctx.beginPath();
          ctx.arc(b.x + Math.sin(t + b.y * 0.04) * 4, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(245, 189, 86, 0.35)';
          ctx.fill();
        });
      }

      // Interactive pointer ripples
      ripplesRef.current = ripplesRef.current.filter((r) => r.alpha > 0.02);
      ripplesRef.current.forEach((r) => {
        r.radius += 2.6;
        r.alpha *= 0.96;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = kombuchaActive
          ? `rgba(245, 189, 86, ${r.alpha})`
          : `rgba(147, 230, 224, ${r.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      t += 0.028;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [mode, kombuchaActive]);

  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111A1D]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={
        mode === 'flowtouch'
          ? 'FlowTouch 3D Spatial Viewer'
          : 'Te-Puaha-o-Waikato Coastal Safety & Taupo Grid'
      }
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#DCE2DF] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5EAE7] px-6 py-4">
          <div className="flex items-center gap-2.5">
            {mode === 'flowtouch' ? (
              <Waves className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
            ) : (
              <Compass className="h-4 w-4 text-[#0D6E6E]" aria-hidden="true" />
            )}
            <h2 className="font-display text-lg font-semibold text-[#111A1D]">
              {mode === 'flowtouch'
                ? 'FlowTouch Interactive Viewer · fluidmotiontv.tech'
                : 'Te-Puaha-o-Waikato & Taupo-Lights · dragon9.online'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close portal inspector"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#526065] hover:bg-[#EFF2F0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {mode === 'flowtouch' ? (
          <div className="p-6">
            <p className="text-xs text-[#526065]">
              Click or drag across the wave plane to generate harmonic ripples.
            </p>
            <div className="relative mt-3 overflow-hidden rounded-lg border border-[#DCE2DF]">
              <canvas
                ref={canvasRef}
                width={640}
                height={320}
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 640;
                  const y = ((e.clientY - rect.top) / rect.height) * 320;
                  if (Math.random() > 0.72) {
                    ripplesRef.current.push({ x, y, radius: 6, alpha: 0.75 });
                  }
                }}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 640;
                  const y = ((e.clientY - rect.top) / rect.height) * 320;
                  ripplesRef.current.push({ x, y, radius: 8, alpha: 0.95 });
                }}
                className="block h-[300px] w-full cursor-crosshair"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#586569]">
                9 harmonic phase ribbons · 3:9 resonance calibration
              </span>

              <button
                type="button"
                onClick={() => setKombuchaActive((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  kombuchaActive
                    ? 'border-[#C67D1A] bg-[#FEF6E8] text-[#7D4B08]'
                    : 'border-[#DCE2DF] bg-[#F6F7F5] text-[#526065] hover:text-[#111A1D]'
                }`}
                title="Toggle Kombucha fermentation mode (shortcut: K)"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {kombuchaActive ? 'Kombucha Brew Active' : 'Kombucha Seal (K)'}
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#DCE2DF] bg-[#F6F7F5] p-4">
                <p className="text-xs font-medium text-[#586569]">
                  Te-Puaha-o-Waikato Boardriders
                </p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#111A1D]">
                  1.8m @ 13s SW
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#526065]">
                  River mouth bar advisory: exercise caution on outgoing ebb tide;
                  clean shoulder lines at mid-tide window.
                </p>
              </div>

              <div className="rounded-lg border border-[#DCE2DF] bg-[#F6F7F5] p-4">
                <p className="text-xs font-medium text-[#586569]">
                  Taupo-Lights Atmospheric Grid
                </p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#111A1D]">
                  50.00 Hz · Clear
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#526065]">
                  Central plateau sky clarity nominal; zero-tracking local telemetry
                  routed via WireGuard &amp; Caddy reverse proxy.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#E5EAE7] p-4 text-xs text-[#526065]">
              <p className="font-semibold text-[#111A1D]">
                Dragon 9 Local-First Infrastructure
              </p>
              <p className="mt-1 leading-relaxed">
                Operated across dragon9, dragon9top, and mobile Termux relay nodes
                with zero third-party ad trackers. Surf archive media remains
                stewarded locally on D9 Archives.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
