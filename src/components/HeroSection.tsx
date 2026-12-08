import { useState } from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { PLAYLIST_URL } from '../data/courseData';

interface HeroSectionProps {
  completedCount: number;
  totalModules: number;
}

export function HeroSection({ completedCount, totalModules }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-black/8">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* 2-Column Hero Split with balanced vertical stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#475569] tracking-tight mb-4">
                Кафедра медіасистем та технологій (МСТ) · ХНУРЕ · Осінь—Весна 2026
              </p>

              <h1 className="text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D1117] mb-5">
                Штучний інтелект у сучасному медіадизайні
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.65] text-[#334155] max-w-[54ch] mb-8">
                Авторський навчальний курс про інтеграцію генеративних моделей у професійний
                дизайн-процес: від архітектури дифузії та інженерії промптів до типографіки,
                брендингу й підготовки макетів до продакшну.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <a
                  href="#video-studio"
                  className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Відкрити відеокурс</span>
                </a>

                <a
                  href="#simulator"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0D1117] bg-white hover:bg-[#ECECE8] border border-black/12 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <span>Симулятор дифузії</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Clean Typographic Attribution & Progress Summary */}
            <div className="pt-6 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
              <div>
                <span className="text-[#64748B]">Викладач дисципліни: </span>
                <a
                  href="#instructor"
                  className="font-semibold text-[#0D1117] hover:text-[#1D4ED8] transition-colors"
                >
                  Олександр Супрун, к.т.н., доцент
                </a>
              </div>
              <div className="font-mono text-xs text-[#475569] tabular-nums">
                Ваш прогрес: <strong className="text-[#0D1117]">{completedCount}</strong> / {totalModules} модулів
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Studio Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[320px] lg:min-h-[460px] rounded-2xl overflow-hidden bg-[#1E293B] border border-black/10">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_ai_design_studio_1796716990059.jpg"
                  alt="Сучасна студія медіадизайну кафедри МСТ з типографічними постерами та робочим місцем"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-white/80 bg-gradient-to-br from-[#0F172A] to-[#1E293B]">
                  <Sparkles className="w-8 h-8 mb-3 text-[#60A5FA]" />
                  <p className="text-sm font-medium text-center">
                    Студія генеративного дизайну кафедри МСТ
                  </p>
                </div>
              )}

              {/* Measured bottom contrast scrim */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 sm:p-6 flex items-end justify-between gap-4">
                <div className="text-white">
                  <p className="text-xs text-white/75 mb-0.5">
                    Навчальний медіапростір · Плейлист YouTube
                  </p>
                  <p className="text-sm sm:text-base font-semibold">
                    Практична інтеграція ШІ у дизайн-воркфлоу
                  </p>
                </div>
                <a
                  href={PLAYLIST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 text-xs font-semibold text-[#0D1117] bg-white hover:bg-[#F1F5F9] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Плейлист ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Course Structure Strip below Hero Split */}
        <div className="mt-10 pt-8 border-t border-black/8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#0D1117] tabular-nums">
              08
            </div>
            <div className="text-sm font-semibold text-[#0D1117] mt-1">
              Матеріалів лекцій (PDF)
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              Повні конспекти та методичні вказівки курсу
            </p>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#0D1117] tabular-nums">
              12+
            </div>
            <div className="text-sm font-semibold text-[#0D1117] mt-1">
              Відеолекцій та розборів
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              Відкритий плейлист кафедри МСТ на YouTube
            </p>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#0D1117] tabular-nums">
              05
            </div>
            <div className="text-sm font-semibold text-[#0D1117] mt-1">
              Лабораторних робіт (+ СР)
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              Реальні завдання, промпти й питання до захисту
            </p>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#1D4ED8] tabular-nums">
              100
            </div>
            <div className="text-sm font-semibold text-[#0D1117] mt-1">
              Балів у рубрикаторі
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              Прозора матриця оцінювання кожного критерію
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
