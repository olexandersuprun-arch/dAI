import { useEffect, useState } from 'react';
import { ExternalLink, Play, BookmarkCheck, FileText } from 'lucide-react';
import {
  PLAYLIST_EMBED_URL,
  PLAYLIST_URL,
  VIDEO_LECTURES,
} from '../data/courseData';

const NOTES_STORAGE_KEY = 'mst_ai_design_lecture_notes_v1';

export function VideoStudioSection() {
  const [selectedLectureId, setSelectedLectureId] = useState<string>(
    VIDEO_LECTURES[0].id
  );
  const [notesByLecture, setNotesByLecture] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(NOTES_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesByLecture));
    } catch {
      // Ignore storage quota errors
    }
  }, [notesByLecture]);

  const activeLecture =
    VIDEO_LECTURES.find((l) => l.id === selectedLectureId) ?? VIDEO_LECTURES[0];

  const handleNoteChange = (value: string) => {
    setNotesByLecture((prev) => ({
      ...prev,
      [activeLecture.id]: value,
    }));
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1200);
  };

  return (
    <section
      id="video-studio"
      className="py-16 sm:py-20 bg-[#0D1117] text-[#F8FAFC]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#60A5FA] mb-2">
              Відеостудія курсу · Плейлист кафедри МСТ
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-white">
              Відеолекції та розбори кейсів
            </h2>
          </div>

          <a
            href={PLAYLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/12 transition-colors self-start lg:self-auto whitespace-nowrap shrink-0"
          >
            <span>Відкрити весь плейлист на YouTube</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* 2-Zone Media Theater */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Embedded YouTube Playlist + Active Lecture Context */}
          <div className="lg:col-span-7 space-y-5">
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/12">
              <iframe
                src={PLAYLIST_EMBED_URL}
                title="Відеокурс: Штучний інтелект для дизайнерів — Кафедра МСТ"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Active Lecture Takeaways & Personal Study Notes */}
            <div className="p-6 rounded-2xl bg-[#161B24] border border-white/10 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
                <span>
                  Лекція {activeLecture.index} · {activeLecture.moduleRef}
                </span>
                <span>Тривалість: {activeLecture.duration}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                    {activeLecture.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeLecture.focus}
                  </p>
                </div>

                {activeLecture.pdfUrl && (
                  <a
                    href={activeLecture.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 self-start"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{activeLecture.pdfTitle || 'Конспект PDF'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {activeLecture.keyTakeaways.map((point, idx) => (
                  <div
                    key={point}
                    className="p-3.5 rounded-xl bg-white/4 border border-white/8 text-xs leading-relaxed text-slate-200"
                  >
                    <span className="font-mono text-[#60A5FA] block mb-1">
                      0{idx + 1}
                    </span>
                    {point}
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="lecture-notes-input"
                    className="text-xs font-semibold text-slate-300"
                  >
                    Особистий конспект до лекції {activeLecture.index}
                  </label>
                  <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                    <BookmarkCheck className="w-3.5 h-3.5 text-[#60A5FA]" />
                    {savedNotice ? 'Збережено локально' : 'Автозбереження у браузері'}
                  </span>
                </div>
                <textarea
                  id="lecture-notes-input"
                  rows={3}
                  value={notesByLecture[activeLecture.id] ?? ''}
                  onChange={(e) => handleNoteChange(e.target.value)}
                  placeholder="Занотуйте ключові промпти, параметри або питання до семінару..."
                  className="w-full rounded-xl bg-[#0D1117] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#3B82F6]"
                />
              </div>
            </div>
          </div>

          {/* Right: Structured Lecture Outline Switcher */}
          <div className="lg:col-span-5 rounded-2xl bg-[#161B24] border border-white/10 p-5 sm:p-6">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
              <h3 className="text-base font-bold text-white">
                Зміст відеолекцій
              </h3>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {VIDEO_LECTURES.length} тем у курсі
              </span>
            </div>

            <div className="space-y-2.5">
              {VIDEO_LECTURES.map((lec) => {
                const isSelected = lec.id === activeLecture.id;
                const hasNote = Boolean(notesByLecture[lec.id]?.trim());

                return (
                  <button
                    key={lec.id}
                    type="button"
                    onClick={() => setSelectedLectureId(lec.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer flex items-start gap-3.5 ${
                      isSelected
                        ? 'bg-[#1D4ED8]/18 border-[#3B82F6]/60'
                        : 'bg-white/3 border-white/8 hover:bg-white/6'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-semibold shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-white/8 text-slate-300'
                      }`}
                    >
                      {isSelected ? <Play className="w-3.5 h-3.5 fill-current" /> : lec.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400 mb-1">
                        <span>{lec.moduleRef}</span>
                        <span>
                          {lec.duration}
                          {hasNote ? ' · є нотатка' : ''}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-white leading-snug">
                        {lec.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 text-xs text-slate-400 leading-relaxed">
              Порада: перемикайте конкретне відео у вбудованому плеєрі YouTube через іконку
              плейлиста у верхньому правому куті кадру або відкривайте список безпосередньо на
              каналі.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
