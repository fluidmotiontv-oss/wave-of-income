import { useEffect, useRef, useState } from 'react';
import { Play, Square, Volume2 } from 'lucide-react';

type TuningMode = '432' | '528' | 'triad';

interface TuningSpec {
  id: TuningMode;
  label: string;
  frequencies: number[];
  caption: string;
}

const TUNING_MODES: TuningSpec[] = [
  {
    id: '432',
    label: '432 Hz',
    frequencies: [432, 216],
    caption: 'Earth fundamental + sub-octave harmonic bed',
  },
  {
    id: '528',
    label: '528 Hz',
    frequencies: [528, 264],
    caption: 'Solfeggio clarity tone + warm octave anchor',
  },
  {
    id: 'triad',
    label: 'Peace Triad',
    frequencies: [432, 528, 648],
    caption: 'Peace to the World seed chord (432 · 528 · 648 Hz)',
  },
];

export function HarmonicAudioDeck() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<TuningMode>('432');
  const [volume, setVolume] = useState(0.22);
  const [pulseSeed, setPulseSeed] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopAudio = () => {
    oscNodesRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // already stopped
      }
    });
    oscNodesRef.current = [];
    if (lfoRef.current) {
      try {
        lfoRef.current.stop();
        lfoRef.current.disconnect();
      } catch {
        // already stopped
      }
      lfoRef.current = null;
    }
    setIsPlaying(false);
  };

  const startAudio = async (targetMode: TuningMode) => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    // Stop any previous oscillators cleanly before rebuilding
    oscNodesRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // noop
      }
    });
    oscNodesRef.current = [];
    if (lfoRef.current) {
      try {
        lfoRef.current.stop();
        lfoRef.current.disconnect();
      } catch {
        // noop
      }
      lfoRef.current = null;
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.01, volume * 0.35), ctx.currentTime + 0.18);

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    masterGainRef.current = masterGain;
    analyserRef.current = analyser;

    const spec = TUNING_MODES.find((t) => t.id === targetMode) ?? TUNING_MODES[0];
    const oscs: OscillatorNode[] = [];

    spec.frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      oscGain.gain.setValueAtTime(idx === 0 ? 0.65 : 0.25, ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      oscs.push(osc);
    });

    if (pulseSeed) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.333, ctx.currentTime); // 1/3 Hz harmonic wave breath
      lfoGain.gain.setValueAtTime(0.08, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(masterGain.gain);
      lfo.start();
      lfoRef.current = lfo;
    }

    oscNodesRef.current = oscs;
    setIsPlaying(true);
  };

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current && isPlaying) {
      masterGainRef.current.gain.setTargetAtTime(
        Math.max(0.005, volume * 0.35),
        audioCtxRef.current.currentTime,
        0.05
      );
    }
  }, [volume, isPlaying]);

  useEffect(() => {
    if (isPlaying) {
      void startAudio(mode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, pulseSeed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Clean subtle baseline grid
      ctx.strokeStyle = 'rgba(17, 26, 29, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      ctx.strokeStyle = '#0D6E6E';
      ctx.lineWidth = 2;
      ctx.beginPath();

      if (isPlaying && analyserRef.current) {
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserRef.current.getByteTimeDomainData(dataArray);

        const sliceWidth = width / bufferLength;
        let x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 2;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          x += sliceWidth;
        }
      } else {
        // Gentle idle preview sine wave representing selected Hz ratio
        const ratio = mode === '432' ? 3 : mode === '528' ? 4 : 6;
        for (let x = 0; x <= width; x += 2) {
          const norm = x / width;
          const amp = (height * 0.22) * Math.sin(norm * Math.PI);
          const y = height / 2 + Math.sin(norm * Math.PI * ratio + phase) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        phase += 0.025;
      }

      ctx.stroke();
      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, mode]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const currentSpec = TUNING_MODES.find((t) => t.id === mode) ?? TUNING_MODES[0];

  return (
    <div className="rounded-xl border border-[#DCE2DF] bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#586569]">
            Unisounds Studio · fluidmotiontv.site
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[#111A1D]">
            432Hz / 528Hz Harmonic Deck
          </h3>
          <p className="mt-1 text-sm text-[#526065]">
            {currentSpec.caption}
          </p>
        </div>

        <button
          type="button"
          onClick={() => (isPlaying ? stopAudio() : void startAudio(mode))}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
            isPlaying
              ? 'bg-[#111A1D] text-white hover:bg-[#233136]'
              : 'bg-[#0D6E6E] text-white hover:bg-[#095252]'
          }`}
        >
          {isPlaying ? (
            <>
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Stop Tone</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Play Resonance</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-[#E5EAE7] bg-[#F6F7F5]">
        <canvas
          ref={canvasRef}
          width={640}
          height={130}
          aria-label="Live harmonic waveform display"
          className="h-[130px] w-full block"
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5EAE7] pt-5">
        <div className="flex items-center gap-1 rounded-lg bg-[#EFF2F0] p-1">
          {TUNING_MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === item.id
                  ? 'bg-white text-[#111A1D] shadow-xs'
                  : 'text-[#526065] hover:text-[#111A1D]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#526065] cursor-pointer">
            <input
              type="checkbox"
              checked={pulseSeed}
              onChange={(e) => setPulseSeed(e.target.checked)}
              className="h-4 w-4 rounded border-[#CBD4D0] accent-[#0D6E6E]"
            />
            <span>Wave Breath (0.33 Hz)</span>
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#526065]">
            <Volume2 className="h-4 w-4 text-[#586569]" aria-hidden="true" />
            <span className="sr-only">Deck volume</span>
            <input
              type="range"
              min={0.05}
              max={0.6}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-24 accent-[#0D6E6E]"
            />
            <span className="font-mono tabular-nums text-[11px] text-[#586569] w-8">
              {Math.round((volume / 0.6) * 100)}%
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
