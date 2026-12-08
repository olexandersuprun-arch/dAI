import { useState } from 'react';
import {
  Check,
  ArrowUpRight,
  X,
  Layers,
  Cpu,
  ShieldCheck,
  FileText,
  ExternalLink,
  Copy,
} from 'lucide-react';
import {
  COURSE_MODULES,
  CourseModule,
  LECTURE_MATERIALS,
  LectureMaterial,
  ModuleCategory,
} from '../data/courseData';

interface CurriculumSectionProps {
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

const CATEGORIES: { id: ModuleCategory; label: string }[] = [
  { id: 'all', label: 'Усі модулі' },
  { id: 'foundations', label: 'Основи генерації' },
  { id: 'composition', label: 'Композиція та UI' },
  { id: 'production', label: 'Брендинг та продакшн' },
];

function ArchitecturalDiagramFallback({
  type,
  title,
}: {
  type?: CourseModule['diagramType'];
  title: string;
}) {
  if (type === 'typography-grid') {
    return (
      <div className="w-full h-full bg-[#ECECE8] p-5 flex flex-col justify-between relative overflow-hidden">
        <div className="grid grid-cols-4 gap-2 h-full opacity-85">
          <div className="border border-black/15 rounded-sm p-2 flex flex-col justify-between bg-white/60">
            <span className="font-mono text-[10px] text-[#475569]">COL 01</span>
            <span className="font-serif italic text-xl text-[#0D1117]">Аа</span>
          </div>
          <div className="col-span-2 border border-[#1D4ED8]/30 rounded-sm p-2.5 flex flex-col justify-between bg-[#1D4ED8]/5">
            <span className="font-mono text-[10px] text-[#1D4ED8]">12-COL SWISS GRID</span>
            <div className="space-y-1.5">
              <div className="h-2 w-4/5 bg-[#0D1117] rounded-xs" />
              <div className="h-1.5 w-3/5 bg-[#64748B]/50 rounded-xs" />
              <div className="h-1.5 w-2/3 bg-[#64748B]/35 rounded-xs" />
            </div>
          </div>
          <div className="border border-black/15 rounded-sm p-2 flex flex-col justify-between bg-white/60">
            <span className="font-mono text-[10px] text-[#475569]">8px</span>
            <Layers className="w-4 h-4 text-[#1D4ED8]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'controlnet-flow') {
    return (
      <div className="w-full h-full bg-[#111622] p-5 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>LATENT DIFFUSION · INPAINTING</span>
          <span>CLIP ViT-L/14</span>
        </div>
        <svg
          viewBox="0 0 320 110"
          className="w-full h-24 my-1"
          aria-label={title}
        >
          <rect x="8" y="20" width="76" height="68" rx="6" fill="none" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 3" />
          <path d="M24 72 L46 36 L68 72 Z" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="88" y1="54" x2="118" y2="54" stroke="#3B82F6" strokeWidth="1.5" />
          <polygon points="118,50 126,54 118,58" fill="#3B82F6" />

          <rect x="130" y="20" width="76" height="68" rx="6" fill="#1E293B" stroke="#3B82F6" strokeWidth="1.2" />
          <circle cx="168" cy="54" r="18" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
          <line x1="210" y1="54" x2="236" y2="54" stroke="#3B82F6" strokeWidth="1.5" />
          <polygon points="236,50 244,54 236,58" fill="#3B82F6" />

          <rect x="248" y="20" width="64" height="68" rx="6" fill="#1D4ED8" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1.2" />
          <path d="M262 72 L280 34 L298 72 Z" fill="#60A5FA" fillOpacity="0.8" />
        </svg>
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
          <span>VAE-кодер</span>
          <span>U-Net + Промпт</span>
          <span>Фінальний рендер</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#ECECE8] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#475569]">
        <span>AUDIO · VIDEO · ETHICS</span>
        <ShieldCheck className="w-4 h-4 text-[#1D4ED8]" />
      </div>
      <div className="grid grid-cols-3 gap-2.5 my-2">
        <div className="bg-white border border-black/10 rounded-lg p-3">
          <div className="font-mono text-xs font-semibold text-[#0D1117]">16:9 / 9:16</div>
          <div className="text-[11px] text-[#64748B] mt-0.5">Firefly Video</div>
        </div>
        <div className="bg-white border border-black/10 rounded-lg p-3">
          <div className="font-mono text-xs font-semibold text-[#0D1117]">TTS / Udio</div>
          <div className="text-[11px] text-[#64748B] mt-0.5">Аудіо й голос</div>
        </div>
        <div className="bg-white border border-black/10 rounded-lg p-3">
          <div className="font-mono text-xs font-semibold text-[#1D4ED8]">Adobe Stock</div>
          <div className="text-[11px] text-[#64748B] mt-0.5">Комерційна етика</div>
        </div>
      </div>
      <div className="text-[11px] text-[#475569] flex items-center gap-1.5">
        <Cpu className="w-3.5 h-3.5 text-[#0D1117]" />
        <span>Конвергенція мультимедійних доменів медіагалузі</span>
      </div>
    </div>
  );
}

export function CurriculumSection({
  completedIds,
  onToggleComplete,
}: CurriculumSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ModuleCategory>('all');
  const [selectedModule, setSelectedModule] = useState<CourseModule | null>(null);
  const [selectedLecture, setSelectedLecture] = useState<LectureMaterial | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);

  const filteredModules =
    activeCategory === 'all'
      ? COURSE_MODULES
      : COURSE_MODULES.filter((mod) => mod.category === activeCategory);

  const handleCopyPrompt = async (promptText: string) => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedPrompt(promptText);
      window.setTimeout(() => setCopiedPrompt(null), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section id="curriculum" className="py-16 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-16">
        {/* Part 1: 6 Course Modules */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
                Програма дисципліни
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0D1117]">
                Шість модулів системної практики
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Фільтр модулів курсу"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAEAE6] rounded-xl self-start lg:self-auto"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0D1117] shadow-xs'
                        : 'text-[#475569] hover:text-[#0D1117]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((mod) => {
              const isDone = completedIds.includes(mod.id);
              const showImage = Boolean(mod.imageUrl) && !brokenImages[mod.id];

              return (
                <article
                  key={mod.id}
                  className="group bg-white rounded-2xl border border-black/8 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="aspect-4/3 w-full overflow-hidden bg-[#ECECE8] border-b border-black/6 relative">
                      {showImage ? (
                        <img
                          src={mod.imageUrl}
                          alt={mod.imageAlt || mod.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [mod.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <ArchitecturalDiagramFallback
                          type={mod.diagramType}
                          title={mod.title}
                        />
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] mb-2.5">
                        <div className="flex items-center gap-2 font-mono tabular-nums">
                          <span className="font-semibold text-[#0D1117]">
                            Модуль {mod.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.categoryLabel}</span>
                        </div>
                        <span className="font-mono tabular-nums">{mod.duration}</span>
                      </div>

                      <h3 className="text-lg font-bold leading-snug text-[#0D1117] mb-2.5">
                        {mod.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#475569] line-clamp-3">
                        {mod.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-black/6 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(mod.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold py-2 px-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isDone
                          ? 'bg-[#059669]/10 text-[#059669]'
                          : 'bg-[#F1F5F9] text-[#475569] hover:text-[#0D1117]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isDone ? 'Опрацьовано' : 'Позначити вивченим'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedModule(mod)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] py-2 px-2 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Деталі модуля</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Part 2: Official Lecture PDF Archive & Study Digests */}
        <div id="lectures-archive" className="pt-12 border-t border-black/8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
                Офіційні файли курсу
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0D1117]">
                Матеріали лекцій та методичні вказівки (PDF)
              </h3>
            </div>
            <div className="font-mono text-xs text-[#64748B] tabular-nums">
              {LECTURE_MATERIALS.length} PDF-матеріалів · Повні презентації та конспекти
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LECTURE_MATERIALS.map((lec) => (
              <article
                key={lec.id}
                className="bg-white rounded-2xl border border-black/8 p-6 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#64748B] mb-2.5 tabular-nums">
                    <span className="font-semibold text-[#1D4ED8]">{lec.number}</span>
                    <span>
                      {lec.moduleRef} · {lec.pagesLabel}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-[#0D1117] leading-snug mb-2.5">
                    {lec.title}
                  </h4>

                  <p className="text-sm text-[#475569] leading-relaxed line-clamp-3 mb-4">
                    {lec.summary}
                  </p>

                  <p className="font-mono text-[11px] text-[#64748B] leading-relaxed mb-4">
                    {lec.tools.slice(0, 4).join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedLecture(lec)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D1117] bg-[#F1F5F9] hover:bg-[#E2E8F0] py-2 px-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>Конспект і тези</span>
                  </button>

                  <a
                    href={lec.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] py-2 px-2 whitespace-nowrap shrink-0"
                  >
                    <span>Відкрити PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Module Detail Modal */}
      {selectedModule && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="module-modal-title"
          onClick={() => setSelectedModule(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-black/10 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="text-xs font-mono text-[#64748B] mb-1.5">
                  Модуль {selectedModule.number} · {selectedModule.categoryLabel} ·{' '}
                  {selectedModule.duration} · {selectedModule.lessonsCount} занять
                </div>
                <h3
                  id="module-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#0D1117]"
                >
                  {selectedModule.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedModule(null)}
                aria-label="Закрити вікно"
                className="w-9 h-9 rounded-lg border border-black/10 flex items-center justify-center text-[#475569] hover:text-[#0D1117] hover:bg-black/5 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#334155] mb-6">
              {selectedModule.summary}
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
                  Результати навчання
                </h4>
                <ul className="space-y-2">
                  {selectedModule.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#0D1117]"
                    >
                      <Check className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-black/8">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                  Інструментарій модуля
                </h4>
                <p className="font-mono text-xs sm:text-sm text-[#0D1117]">
                  {selectedModule.tools.join(' · ')}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F6F6F4] border border-black/6">
                <h4 className="text-xs font-semibold text-[#1D4ED8] mb-1">
                  Практичне завдання
                </h4>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {selectedModule.practicalTask}
                </p>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-black/8 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleComplete(selectedModule.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    completedIds.includes(selectedModule.id)
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                  }`}
                >
                  {completedIds.includes(selectedModule.id)
                    ? 'Позначено як опрацьовано'
                    : 'Позначити модуль вивченим'}
                </button>

                {selectedModule.relatedPdfUrl && (
                  <a
                    href={selectedModule.relatedPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0D1117] bg-[#F1F5F9] hover:bg-[#E2E8F0] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{selectedModule.relatedPdfLabel || 'Відкрити PDF'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedModule(null)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] hover:text-[#0D1117] hover:bg-black/5 cursor-pointer"
              >
                Закрити
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lecture Material Digest Modal */}
      {selectedLecture && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lecture-modal-title"
          onClick={() => setSelectedLecture(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-black/10 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="text-xs font-mono text-[#64748B] mb-1.5 tabular-nums">
                  {selectedLecture.number} · {selectedLecture.moduleRef} ·{' '}
                  {selectedLecture.pagesLabel}
                </div>
                <h3
                  id="lecture-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#0D1117]"
                >
                  {selectedLecture.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLecture(null)}
                aria-label="Закрити конспект"
                className="w-9 h-9 rounded-lg border border-black/10 flex items-center justify-center text-[#475569] hover:text-[#0D1117] hover:bg-black/5 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#334155] mb-6">
              {selectedLecture.summary}
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
                  Ключові поняття та кейси лекції
                </h4>
                <ul className="space-y-2">
                  {selectedLecture.keyConcepts.map((concept) => (
                    <li
                      key={concept}
                      className="flex items-start gap-2.5 text-sm text-[#0D1117]"
                    >
                      <Check className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" />
                      <span>{concept}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-black/8">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                  Інструменти та сервіси
                </h4>
                <p className="font-mono text-xs sm:text-sm text-[#0D1117]">
                  {selectedLecture.tools.join(' · ')}
                </p>
              </div>

              {selectedLecture.samplePrompts && selectedLecture.samplePrompts.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-black/8">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Приклад промпту з матеріалів
                  </h4>
                  {selectedLecture.samplePrompts.map((item) => {
                    const isCopied = copiedPrompt === item.prompt;
                    return (
                      <div
                        key={item.label}
                        className="p-4 rounded-xl bg-[#F6F6F4] border border-black/8"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-semibold text-[#0D1117]">
                            {item.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyPrompt(item.prompt)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>{isCopied ? 'Скопійовано' : 'Копіювати'}</span>
                          </button>
                        </div>
                        <p className="font-mono text-xs leading-relaxed text-[#334155]">
                          {item.prompt}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-7 pt-5 border-t border-black/8 flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedLecture.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Відкрити оригінальний PDF</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setSelectedLecture(null)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] hover:text-[#0D1117] hover:bg-black/5 cursor-pointer"
              >
                Закрити
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
