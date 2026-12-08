import { useState } from 'react';
import { ExternalLink, BookOpen, GraduationCap, FileText } from 'lucide-react';
import {
  INSTRUCTOR_PHOTO_URL,
  PLAYLIST_URL,
  SELF_STUDY_PDF_URL,
} from '../data/courseData';

export function InstructorFooter() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <>
      <section id="instructor" className="py-16 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Portrait Column */}
            <div className="lg:col-span-5 flex">
              <div className="w-full min-h-[360px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-[#1E293B] border border-black/10 relative">
                {!portraitError ? (
                  <img
                    src={INSTRUCTOR_PHOTO_URL}
                    alt="Олександр Супрун — викладач курсу «Штучний інтелект для дизайнерів» кафедри МСТ"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-white/85">
                    <GraduationCap className="w-10 h-10 mb-3 text-[#60A5FA]" />
                    <p className="font-semibold text-base">Олександр Супрун</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Кафедра МСТ · ХНУРЕ
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Editorial Bio & Methodology */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
                  Автор та викладач дисципліни
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0D1117] mb-2">
                  Олександр Супрун
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#475569] mb-6">
                  Кандидат технічних наук, доцент кафедри медіасистем та технологій (МСТ), ХНУРЕ
                </p>

                <blockquote className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#0D1117] mb-6">
                  «Нейромережа не замінює дизайнера — вона піднімає ціну візуальної культури,
                  композиційного мислення та здатності формулювати точну архітектурну задачу».
                </blockquote>

                <p className="text-sm sm:text-base text-[#334155] leading-relaxed mb-8 max-w-[64ch]">
                  Програма дисципліни сформована з урахуванням реальних потреб сучасної
                  медіагалузі, поліграфічних технологій та вебпродакшну. Студенти опановують
                  не окремі «кнопки», а цілісну методологію роботи з генеративними моделями: від
                  контролю структури до додрукарської якості й етичних стандартів.
                </p>
              </div>

              <div className="pt-6 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-start gap-3 max-w-sm">
                  <BookOpen className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-[#0D1117]">
                      Специфіка медіагалузі
                    </div>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      Орієнтація на видавничо-поліграфічні, бренд-дизайнерські та
                      цифрові мультимедійні проєкти.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={SELF_STUDY_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[#0D1117] bg-white hover:bg-[#ECECE8] border border-black/12 transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4 text-[#1D4ED8]" />
                    <span>Методвказівки (PDF)</span>
                  </a>

                  <a
                    href={PLAYLIST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#0D1117] hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Відеоплейлист на YouTube</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/8 bg-white py-8">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <div className="space-y-1">
            <div className="font-semibold text-[#0D1117]">
              Кафедра медіасистем та технологій (МСТ) · ХНУРЕ
            </div>
            <div>
              Дисципліна «Штучний інтелект для дизайнерів» · Викладач: Олександр Супрун
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-medium text-[#475569]">
            <a href="#curriculum" className="hover:text-[#0D1117] transition-colors">
              Програма
            </a>
            <a href="#video-studio" className="hover:text-[#0D1117] transition-colors">
              Відеокурс
            </a>
            <a href="#simulator" className="hover:text-[#0D1117] transition-colors">
              Симулятор
            </a>
            <a href="#labs" className="hover:text-[#0D1117] transition-colors">
              Практикум
            </a>
            <a
              href={PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1D4ED8] hover:underline"
            >
              YouTube Плейлист ↗
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
