import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  Copy,
  Check,
  AlertTriangle,
  CheckCircle2,
  Info,
} from 'lucide-react';

type LearningStage = 'stage1' | 'stage2' | 'stage3';
type GridMode = 'thirds' | 'golden' | 'swiss';
type StylePreset = 'architectural' | 'poster' | 'industrial' | 'editorial';

interface PresetMeta {
  id: StylePreset;
  label: string;
  palette: [string, string, string, string];
  promptToken: string;
}

const STYLE_PRESETS: PresetMeta[] = [
  {
    id: 'architectural',
    label: 'Архітектурний мінімалізм',
    palette: ['#F4F4F0', '#1E293B', '#1D4ED8', '#CBD5E1'],
    promptToken: 'minimalist architectural composition, travertine & brushed aluminum',
  },
  {
    id: 'poster',
    label: 'Поліграфічний постер',
    palette: ['#FAF7F2', '#111827', '#E11D48', '#F59E0B'],
    promptToken: 'Swiss editorial poster print, bold geometric hierarchy, tactile paper grain',
  },
  {
    id: 'industrial',
    label: 'Промисловий рендер',
    palette: ['#0F172A', '#334155', '#0EA5E9', '#E2E8F0'],
    promptToken: 'precision industrial product study, anodized matte surfaces, studio rim light',
  },
  {
    id: 'editorial',
    label: 'Редакційна фотографія',
    palette: ['#EAE6DF', '#1F2937', '#059669', '#D6D3D1'],
    promptToken: 'documentary editorial photography, Leica 35mm, natural window shadows',
  },
];

const SUBJECT_OPTIONS = [
  'скульптурна керамічна форма на кам’яному п’єдесталі',
  'модульний інтерфейс на матовому скляному дисплеї',
  'серія мінімалістичного паковання для культурного бренду',
  'абстрактна типографічна інсталяція у виставковому залі',
];

const LIGHTING_OPTIONS = [
  'м’яке розсіяне бокове світло з вікна',
  'контрастне студійне контрове освітлення',
  'чисте денне освітлення золотої години',
  'рівномірне музейне експозиційне світло',
];

const OPTICS_OPTIONS = [
  'Leica 35mm, f/2.8, легка глибина різкості',
  '50mm macro, ортогональна перспектива',
  '85mm студійний портретний об’єктив, f/2.0',
  '24mm ширококутний архітектурний об’єктив',
];

const ASPECT_OPTIONS = ['16:9', '4:3', '3:4', '1:1'] as const;

export function DiffusionLabSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Simulation Parameters
  const [stage, setStage] = useState<LearningStage>('stage1');
  const [steps, setSteps] = useState<number>(28);
  const [currentStep, setCurrentStep] = useState<number>(28);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [cfgScale, setCfgScale] = useState<number>(7.5);
  const [compWeight, setCompWeight] = useState<number>(80);
  const [gridMode, setGridMode] = useState<GridMode>('golden');
  const [stylePreset, setStylePreset] = useState<StylePreset>('architectural');

  // Stage 3 Prompt Builder
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [lighting, setLighting] = useState<string>(LIGHTING_OPTIONS[0]);
  const [optics, setOptics] = useState<string>(OPTICS_OPTIONS[0]);
  const [aspectRatio, setAspectRatio] = useState<(typeof ASPECT_OPTIONS)[number]>('4:3');
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);

  // Sync currentStep ceiling when user changes max steps
  useEffect(() => {
    setCurrentStep((prev) => Math.min(prev, steps));
  }, [steps]);

  // Playback loop for Denoising trajectory (t = 0 -> steps)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps) {
          setIsPlaying(false);
          return steps;
        }
        return prev + 1;
      });
    }, 95);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps]);

  const activePreset = useMemo(
    () => STYLE_PRESETS.find((p) => p.id === stylePreset) ?? STYLE_PRESETS[0],
    [stylePreset]
  );

  // Semantic Equilibrium Status (No hue-only signaling: includes explicit icon + label)
  const balanceState = useMemo(() => {
    const progress = currentStep / Math.max(1, steps);
    if (progress < 0.35) {
      return {
        label: 'ВИСОКИЙ ЛАТЕНТНИЙ ШУМ',
        detail: 'Рання фаза дифузії: формуються лише глобальні світлові плями та макрокомпозиція.',
        tone: 'info' as const,
      };
    }
    if (cfgScale > 11.5) {
      return {
        label: 'ПЕРЕНАСИЧЕННЯ CFG (РИЗИК АРТЕФАКТІВ)',
        detail: 'Занадто високий CFG перенасичує краї та створює "перепалений" контраст.',
        tone: 'warning' as const,
      };
    }
    if (cfgScale < 3.5) {
      return {
        label: 'СЛАБКЕ СЛІДУВАННЯ ПРОМПТУ',
        detail: 'Низький CFG дає вільні абстракції, але розмиває точність дизайнерського запиту.',
        tone: 'warning' as const,
      };
    }
    return {
      label: 'ОПТИМАЛЬНА ДИФУЗІЙНА РІВНОВАГА',
      detail: 'Збалансована чіткість форми, природні переходи світлотіні та точне слідування сітці.',
      tone: 'nominal' as const,
    };
  }, [cfgScale, currentStep, steps]);

  // Render real-time Canvas Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const progress = Math.max(0, Math.min(1, currentStep / Math.max(1, steps)));
    const [bg, dark, accent, muted] = activePreset.palette;

    // 1. Background Field
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // 2. Compute CFG sharpness / contrast distortion factor
    const cfgClarity = Math.min(1.35, Math.max(0.4, cfgScale / 7.5));
    const overBurn = cfgScale > 11.5 ? (cfgScale - 11.5) * 0.14 : 0;
    const structureAlpha = Math.pow(progress, 0.72);
    const weightShift = ((compWeight - 50) / 100) * 90;

    // 3. Draw Focal Geometric Composition (sculptural forms responding to weight & CFG)
    ctx.save();
    ctx.globalAlpha = 0.25 + structureAlpha * 0.75;

    // Ambient shadow plane
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, bg);
    grad.addColorStop(1, muted);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Primary Architectural Plinth / Form
    const focalX =
      gridMode === 'golden'
        ? width * 0.618 - weightShift * 0.4
        : gridMode === 'thirds'
        ? width * 0.333 + weightShift * 0.5
        : width * 0.5 + weightShift * 0.35;
    const focalY =
      gridMode === 'golden' ? height * 0.52 : height * 0.54;

    // Shadow cast
    ctx.fillStyle = dark;
    ctx.globalAlpha = 0.08 + structureAlpha * 0.12;
    ctx.beginPath();
    ctx.ellipse(focalX + 24, focalY + 110, 145, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    // Main Geometric Object
    ctx.globalAlpha = 0.3 + structureAlpha * 0.7;
    const objGrad = ctx.createLinearGradient(
      focalX - 100,
      focalY - 120,
      focalX + 100,
      focalY + 110
    );
    objGrad.addColorStop(0, accent);
    objGrad.addColorStop(1, dark);
    ctx.fillStyle = objGrad;

    if (stylePreset === 'poster') {
      // Bold overlapping Swiss typography-like planes
      ctx.fillRect(focalX - 110, focalY - 130, 150, 210);
      ctx.fillStyle = dark;
      ctx.beginPath();
      ctx.arc(focalX + 55, focalY + 15, 78, 0, Math.PI * 2);
      ctx.fill();
    } else if (stylePreset === 'industrial') {
      // Precision chamfered cylinder / prism
      ctx.beginPath();
      ctx.roundRect(focalX - 95, focalY - 115, 190, 210, 28);
      ctx.fill();
      ctx.strokeStyle = bg;
      ctx.lineWidth = 2.5 * cfgClarity;
      ctx.beginPath();
      ctx.arc(focalX, focalY - 10, 52, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Architectural monolith + sphere
      ctx.beginPath();
      ctx.moveTo(focalX - 105, focalY + 100);
      ctx.lineTo(focalX - 40, focalY - 125);
      ctx.lineTo(focalX + 95, focalY - 90);
      ctx.lineTo(focalX + 115, focalY + 100);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = muted;
      ctx.beginPath();
      ctx.arc(focalX - 65, focalY + 45, 58, 0, Math.PI * 2);
      ctx.fill();
    }

    // Over-saturation / over-burn ring artifact when CFG > 11.5
    if (overBurn > 0 && progress > 0.45) {
      ctx.strokeStyle = '#DC2626';
      ctx.globalAlpha = Math.min(0.65, overBurn);
      ctx.lineWidth = 3;
      ctx.strokeRect(focalX - 120, focalY - 140, 240, 260);
    }
    ctx.restore();

    // 4. Deterministic Latent Noise Grain Overlay (inversely proportional to progress)
    const noiseIntensity = Math.pow(1 - progress, 1.35);
    if (noiseIntensity > 0.015) {
      const cellSize = Math.max(4, Math.round(16 * (1 - progress * 0.75)));
      for (let y = 0; y < height; y += cellSize) {
        for (let x = 0; x < width; x += cellSize) {
          // Fast deterministic pseudo-random hash
          const hash = Math.sin(x * 12.9898 + y * 78.233 + currentStep * 3.1) * 43758.5453;
          const rand = hash - Math.floor(hash);
          ctx.fillStyle = rand > 0.5 ? dark : bg;
          ctx.globalAlpha = noiseIntensity * (0.18 + rand * 0.45);
          ctx.fillRect(x, y, cellSize, cellSize);
        }
      }
      ctx.globalAlpha = 1;
    }

    // 5. Composition Grid Overlay
    ctx.save();
    ctx.strokeStyle = stylePreset === 'industrial' ? 'rgba(255,255,255,0.28)' : 'rgba(13,17,23,0.22)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);

    if (gridMode === 'thirds') {
      [0.333, 0.666].forEach((r) => {
        ctx.beginPath();
        ctx.moveTo(width * r, 0);
        ctx.lineTo(width * r, height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, height * r);
        ctx.lineTo(width, height * r);
        ctx.stroke();
      });
    } else if (gridMode === 'golden') {
      [0.382, 0.618].forEach((r) => {
        ctx.beginPath();
        ctx.moveTo(width * r, 0);
        ctx.lineTo(width * r, height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, height * r);
        ctx.lineTo(width, height * r);
        ctx.stroke();
      });
      // Focal intersection highlight
      ctx.setLineDash([]);
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(width * 0.618, height * 0.382, 8, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // 12-column Swiss architectural grid
      const cols = 12;
      const margin = 28;
      const colW = (width - margin * 2) / cols;
      for (let c = 0; c <= cols; c++) {
        const x = margin + c * colW;
        ctx.beginPath();
        ctx.moveTo(x, margin);
        ctx.lineTo(x, height - margin);
        ctx.stroke();
      }
    }
    ctx.restore();
  }, [activePreset, cfgScale, compWeight, currentStep, gridMode, steps, stylePreset]);

  // Compiled Production Prompt
  const compiledPrompt = useMemo(() => {
    const gridPhrase =
      gridMode === 'golden'
        ? 'golden ratio focal balance'
        : gridMode === 'thirds'
        ? 'rule of thirds editorial framing'
        : 'Swiss modular grid precision';
    return `${subject}, ${activePreset.promptToken}, ${lighting}, ${optics}, ${gridPhrase} --ar ${aspectRatio} --stylize ${Math.round(
      cfgScale * 55
    )}`;
  }, [activePreset.promptToken, aspectRatio, cfgScale, gridMode, lighting, optics, subject]);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(compiledPrompt);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handlePlayToggle = () => {
    if (currentStep >= steps) {
      setCurrentStep(1);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const snrPercent = Math.round((currentStep / Math.max(1, steps)) * 100);

  return (
    <section id="simulator" className="py-16 sm:py-20 border-b border-black/8">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Title */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
            Інтерактивна лабораторія
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0D1117] mb-3">
            Симулятор дифузійного синтезу та композиції
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Досліджуйте наживо, як кількість кроків денойзингу, сила слідування тексту (CFG
            Scale) та вибір модульної сітки формують фінальний кадр і точність промпту.
          </p>
        </div>

        {/* Two-Zone Sandbox Layout: 65% Stage (left) + 35% Control Deck (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Stage Zone (7 of 12 cols ~ 60-65%) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-black/10 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              {/* Stage Telemetry Header (tabular-nums) */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-black/8">
                <div className="font-mono text-xs text-[#475569] tabular-nums">
                  Крок{' '}
                  <strong className="text-[#0D1117]">{currentStep}</strong> / {steps}{' '}
                  <span aria-hidden="true">·</span> Збіжність{' '}
                  <strong className="text-[#1D4ED8]">{snrPercent}%</strong>
                </div>

                {/* Explicit Dual-Coded Semantic Status (Icon + Text) */}
                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${
                    balanceState.tone === 'nominal'
                      ? 'text-[#059669]'
                      : balanceState.tone === 'warning'
                      ? 'text-[#D97706]'
                      : 'text-[#0284C7]'
                  }`}
                >
                  {balanceState.tone === 'nominal' && (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  )}
                  {balanceState.tone === 'warning' && (
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                  )}
                  {balanceState.tone === 'info' && <Info className="w-4 h-4 shrink-0" />}
                  <span>{balanceState.label}</span>
                </div>
              </div>

              {/* Interactive Canvas Viewport */}
              <div className="rounded-xl overflow-hidden border border-black/8 bg-[#EAEAE6] relative">
                <canvas
                  ref={canvasRef}
                  width={760}
                  height={460}
                  className="w-full h-auto block"
                  aria-label="Інтерактивна симуляція процесу дифузії та сіткової композиції"
                />
              </div>

              {/* Dynamic Annotation tied to current state */}
              <p className="mt-4 text-xs sm:text-sm text-[#475569] leading-relaxed">
                {balanceState.detail}
              </p>
            </div>

            {/* Playback & Trajectory Scrubber Controls */}
            <div className="mt-6 pt-5 border-t border-black/8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Пауза</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Запустити дифузію</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStep((prev) => Math.min(steps, prev + 1));
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0D1117] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <StepForward className="w-3.5 h-3.5" />
                  <span>+1 крок</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStep(1);
                  }}
                  aria-label="Скинути до початкового шуму"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#475569] hover:text-[#0D1117] hover:bg-[#F1F5F9] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Скинути</span>
                </button>
              </div>

              <div className="flex items-center gap-3 flex-1 min-w-[200px] max-w-xs">
                <label
                  htmlFor="scrubber-step"
                  className="text-xs font-mono text-[#64748B] whitespace-nowrap"
                >
                  Фаза t:
                </label>
                <input
                  id="scrubber-step"
                  type="range"
                  min={1}
                  max={steps}
                  value={currentStep}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setCurrentStep(Number(e.target.value));
                  }}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Right Control & Concept Deck (5 of 12 cols ~ 40%) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-black/10 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              {/* Progressive Learning Stages */}
              <div
                role="tablist"
                aria-label="Етапи налаштування симуляції"
                className="grid grid-cols-3 gap-1 p-1 bg-[#F1F5F9] rounded-xl mb-6"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={stage === 'stage1'}
                  onClick={() => setStage('stage1')}
                  className={`py-2 px-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer truncate ${
                    stage === 'stage1'
                      ? 'bg-white text-[#0D1117] shadow-xs'
                      : 'text-[#475569] hover:text-[#0D1117]'
                  }`}
                >
                  1. Дифузія
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={stage === 'stage2'}
                  onClick={() => setStage('stage2')}
                  className={`py-2 px-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer truncate ${
                    stage === 'stage2'
                      ? 'bg-white text-[#0D1117] shadow-xs'
                      : 'text-[#475569] hover:text-[#0D1117]'
                  }`}
                >
                  2. Сітка й стиль
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={stage === 'stage3'}
                  onClick={() => setStage('stage3')}
                  className={`py-2 px-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer truncate ${
                    stage === 'stage3'
                      ? 'bg-white text-[#0D1117] shadow-xs'
                      : 'text-[#475569] hover:text-[#0D1117]'
                  }`}
                >
                  3. Промпт
                </button>
              </div>

              {/* Stage 1 Controls: Sampling & CFG */}
              {stage === 'stage1' && (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold mb-2">
                      <label htmlFor="slider-steps" className="text-[#0D1117]">
                        Кількість кроків денойзингу
                      </label>
                      <span className="font-mono text-[#1D4ED8] tabular-nums">
                        {steps} кроків
                      </span>
                    </div>
                    <input
                      id="slider-steps"
                      type="range"
                      min={10}
                      max={50}
                      step={2}
                      value={steps}
                      onChange={(e) => setSteps(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
                      <span>10 (ескіз)</span>
                      <span>28 (баланс)</span>
                      <span>50 (детально)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold mb-2">
                      <label htmlFor="slider-cfg" className="text-[#0D1117]">
                        CFG Scale (точність слідування промпту)
                      </label>
                      <span className="font-mono text-[#1D4ED8] tabular-nums">
                        {cfgScale.toFixed(1)}
                      </span>
                    </div>
                    <input
                      id="slider-cfg"
                      type="range"
                      min={1}
                      max={15}
                      step={0.5}
                      value={cfgScale}
                      onChange={(e) => setCfgScale(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
                      <span>1.0 (вільно)</span>
                      <span>7.5 (стандарт)</span>
                      <span>15.0 (жорстко)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold mb-2">
                      <label htmlFor="slider-weight" className="text-[#0D1117]">
                        Вага композиційного центру
                      </label>
                      <span className="font-mono text-[#1D4ED8] tabular-nums">
                        {compWeight}%
                      </span>
                    </div>
                    <input
                      id="slider-weight"
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      value={compWeight}
                      onChange={(e) => setCompWeight(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  {/* Mathematical Equilibrium Curve */}
                  <div className="p-4 rounded-xl bg-[#F6F6F4] border border-black/6">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#0D1117] mb-2">
                      <span>Крива точності vs. варіативності</span>
                      <span className="font-mono text-[11px] text-[#64748B]">
                        CFG = {cfgScale.toFixed(1)}
                      </span>
                    </div>
                    <svg viewBox="0 0 260 72" className="w-full h-16 overflow-visible">
                      <line x1="0" y1="64" x2="260" y2="64" stroke="#CBD5E1" strokeWidth="1" />
                      <path
                        d="M 8 56 Q 110 10 252 46"
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="2"
                      />
                      <circle
                        cx={8 + ((cfgScale - 1) / 14) * 244}
                        cy={
                          56 -
                          Math.sin(((cfgScale - 1) / 14) * Math.PI) * 34 +
                          (cfgScale > 10 ? (cfgScale - 10) * 3.5 : 0)
                        }
                        r="5"
                        fill="#0D1117"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    </svg>
                    <p className="text-[11px] text-[#64748B] mt-1">
                      Максимум візуальної якості досягається у діапазоні CFG 5.5–9.0.
                    </p>
                  </div>
                </div>
              )}

              {/* Stage 2 Controls: Composition Grid & Style Preset */}
              {stage === 'stage2' && (
                <div className="space-y-6">
                  <div>
                    <div className="text-xs font-semibold text-[#0D1117] mb-2.5">
                      Модульна сітка композиції
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'golden', label: 'Золотий перетин' },
                          { id: 'thirds', label: 'Правило третин' },
                          { id: 'swiss', label: '12-кол. сітка' },
                        ] as const
                      ).map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGridMode(g.id)}
                          className={`py-2.5 px-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            gridMode === g.id
                              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                              : 'bg-white text-[#334155] border-black/10 hover:bg-[#F8FAFC]'
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-[#0D1117] mb-2.5">
                      Стилістичний пресет візуалізації
                    </div>
                    <div className="space-y-2">
                      {STYLE_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setStylePreset(preset.id)}
                          className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                            stylePreset === preset.id
                              ? 'border-[#1D4ED8] bg-[#1D4ED8]/5'
                              : 'border-black/10 hover:bg-[#F6F6F4]'
                          }`}
                        >
                          <span className="text-xs sm:text-sm font-semibold text-[#0D1117]">
                            {preset.label}
                          </span>
                          <div className="flex items-center gap-1">
                            {preset.palette.map((hex) => (
                              <span
                                key={hex}
                                className="w-4 h-4 rounded-sm border border-black/15"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Stage 3 Controls: Prompt Anatomy Constructor */}
              {stage === 'stage3' && (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="prompt-subject"
                      className="block text-xs font-semibold text-[#0D1117] mb-1.5"
                    >
                      1. Головний об’єкт (Subject)
                    </label>
                    <select
                      id="prompt-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-black/12 bg-[#F6F6F4] px-3 py-2 text-xs sm:text-sm text-[#0D1117] focus:outline-none focus:border-[#1D4ED8]"
                    >
                      {SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="prompt-lighting"
                      className="block text-xs font-semibold text-[#0D1117] mb-1.5"
                    >
                      2. Світлотіньовий малюнок (Lighting)
                    </label>
                    <select
                      id="prompt-lighting"
                      value={lighting}
                      onChange={(e) => setLighting(e.target.value)}
                      className="w-full rounded-xl border border-black/12 bg-[#F6F6F4] px-3 py-2 text-xs sm:text-sm text-[#0D1117] focus:outline-none focus:border-[#1D4ED8]"
                    >
                      {LIGHTING_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="prompt-optics"
                      className="block text-xs font-semibold text-[#0D1117] mb-1.5"
                    >
                      3. Оптика та камера (Optics)
                    </label>
                    <select
                      id="prompt-optics"
                      value={optics}
                      onChange={(e) => setOptics(e.target.value)}
                      className="w-full rounded-xl border border-black/12 bg-[#F6F6F4] px-3 py-2 text-xs sm:text-sm text-[#0D1117] focus:outline-none focus:border-[#1D4ED8]"
                    >
                      {OPTICS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-[#0D1117] mb-1.5">
                      4. Формат кадру (--ar)
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {ASPECT_OPTIONS.map((ar) => (
                        <button
                          key={ar}
                          type="button"
                          onClick={() => setAspectRatio(ar)}
                          className={`py-2 rounded-lg font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                            aspectRatio === ar
                              ? 'bg-[#0D1117] text-white border-[#0D1117]'
                              : 'bg-white text-[#475569] border-black/12 hover:text-[#0D1117]'
                          }`}
                        >
                          {ar}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Live Compiled Prompt Output (always accessible at bottom of Control Deck) */}
            <div className="mt-6 pt-5 border-t border-black/8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[#0D1117]">
                  Згенерована формула промпту
                </span>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
                >
                  {copiedPrompt ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Скопійовано</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Копіювати</span>
                    </>
                  )}
                </button>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0D1117] text-[#E2E8F0] font-mono text-xs leading-relaxed break-words">
                {compiledPrompt}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
