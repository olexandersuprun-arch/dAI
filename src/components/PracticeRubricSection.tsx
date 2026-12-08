import { useEffect, useState } from 'react';
import {
  CheckSquare,
  Square,
  ExternalLink,
  Copy,
  ChevronDown,
  ChevronUp,
  FileText,
} from 'lucide-react';
import { LAB_WORKS, RUBRIC_CRITERIA } from '../data/courseData';

const CHECKLIST_STORAGE_KEY = 'mst_ai_design_lab_checklist_v2';

export function PracticeRubricSection() {
  const [activeLabId, setActiveLabId] = useState<string>(LAB_WORKS[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [copiedPromptKey, setCopiedPromptKey] = useState<string | null>(null);
  const [questionsOpen, setQuestionsOpen] = useState<boolean>(false);

  // Rubric Interactive Simulator (Default: "Високий" level across all 4 criteria)
  const [selectedLevels, setSelectedLevels] = useState<Record<string, number>>({
    'crit-concept': 21,
    'crit-prompt': 21,
    'crit-composition': 21,
    'crit-tech': 21,
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignore quota errors
    }
  }, [checkedItems]);

  const activeLab = LAB_WORKS.find((l) => l.id === activeLabId) ?? LAB_WORKS[0];

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleCopyPrompt = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPromptKey(key);
      window.setTimeout(() => setCopiedPromptKey(null), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  const completedChecklistCount = activeLab.checklist.filter(
    (_, idx) => checkedItems[`${activeLab.id}-${idx}`]
  ).length;

  const totalScore = Object.values(selectedLevels).reduce((sum, v) => sum + v, 0);

  const gradeVerdict =
    totalScore >= 90
      ? 'Відмінно (A) — Студійний рівень подачі'
      : totalScore >= 75
      ? 'Добре (B/C) — Впевнене володіння інструментами'
      : totalScore >= 60
      ? 'Задовільно (D/E) — Базове виконання брифа'
      : 'Потребує доопрацювання';

  return (
    <section id="labs" className="py-16 sm:py-20 border-b border-black/8">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-16">
        {/* Part 1: Real Laboratory Works + Self-Study Workspace */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
                Лабораторний практикум і самостійна робота
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0D1117]">
                Реальні завдання та чеклисти захисту
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Вибір лабораторної роботи"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAEAE6] rounded-xl self-start lg:self-auto"
            >
              {LAB_WORKS.map((lab) => {
                const isActive = lab.id === activeLab.id;
                return (
                  <button
                    key={lab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveLabId(lab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#0D1117] shadow-xs'
                        : 'text-[#475569] hover:text-[#0D1117]'
                    }`}
                  >
                    {lab.number}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-black/10 p-6 sm:p-8 space-y-8">
            {/* Lab Top Header + PDF Link */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 pb-6 border-b border-black/8">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#64748B]">
                  <span className="font-semibold text-[#1D4ED8]">{activeLab.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeLab.week}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Макс. {activeLab.maxPoints} балів</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#0D1117]">
                  {activeLab.title}
                </h3>

                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  {activeLab.brief}
                </p>

                <p className="font-mono text-xs text-[#64748B] pt-1">
                  Інструменти: {activeLab.tools.join(' · ')}
                </p>
              </div>

              <a
                href={activeLab.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 self-start"
              >
                <FileText className="w-4 h-4" />
                <span>Відкрити методичку PDF</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Main 2-Column Lab Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Real Numbered Tasks + Prompt Examples + Deliverables */}
              <div className="lg:col-span-7 space-y-7">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-4">
                    Обов’язкові завдання ({activeLab.tasks.length})
                  </h4>

                  <div className="space-y-4">
                    {activeLab.tasks.map((task, idx) => {
                      const promptKey = `${activeLab.id}-task-${idx}`;
                      const isCopied = copiedPromptKey === promptKey;

                      return (
                        <div
                          key={task.title}
                          className="p-4 sm:p-5 rounded-xl bg-[#F6F6F4] border border-black/6 space-y-3"
                        >
                          <div className="text-sm sm:text-base font-bold text-[#0D1117]">
                            {task.title}
                          </div>
                          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                            {task.description}
                          </p>

                          {task.examplePrompt && (
                            <div className="pt-2.5 border-t border-black/8">
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <span className="text-[11px] font-semibold text-[#64748B]">
                                  Приклад промпту з методички
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopyPrompt(promptKey, task.examplePrompt!)
                                  }
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer whitespace-nowrap shrink-0"
                                >
                                  <Copy className="w-3 h-3" />
                                  <span>{isCopied ? 'Скопійовано' : 'Копіювати'}</span>
                                </button>
                              </div>
                              <p className="font-mono text-xs leading-relaxed text-[#0D1117] bg-white border border-black/8 rounded-lg p-3">
                                {task.examplePrompt}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-black/8">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-3">
                    Вимоги до звіту та артефактів здачі
                  </h4>
                  <ul className="space-y-2 text-sm text-[#0D1117]">
                    {activeLab.deliverables.map((item, idx) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-[#64748B] mt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Persistent Self-Checklist + Collapsible Control Questions */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-[#F6F6F4] rounded-xl p-5 sm:p-6 border border-black/6">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm font-bold text-[#0D1117]">
                      Чеклист самоперевірки перед захистом
                    </h4>
                    <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                      {completedChecklistCount}/{activeLab.checklist.length}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] mb-4">
                    Позначте виконані пункти — прогрес зберігається автоматично.
                  </p>

                  <div className="space-y-2.5">
                    {activeLab.checklist.map((item, idx) => {
                      const key = `${activeLab.id}-${idx}`;
                      const checked = Boolean(checkedItems[key]);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleCheck(key)}
                          className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                            checked
                              ? 'bg-white border-[#059669]/40 text-[#0D1117]'
                              : 'bg-white border-black/8 text-[#334155] hover:border-black/20'
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
                          )}
                          <span className="text-xs sm:text-sm leading-snug">{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Collapsible Control Questions */}
                <div className="rounded-xl border border-black/10 bg-white overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={questionsOpen}
                    onClick={() => setQuestionsOpen((prev) => !prev)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#F6F6F4] transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#0D1117]">
                        Контрольні питання для захисту
                      </div>
                      <div className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                        {activeLab.controlQuestions.length} ключових запитань із методички
                      </div>
                    </div>
                    {questionsOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#475569] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#475569] shrink-0" />
                    )}
                  </button>

                  {questionsOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-black/8 space-y-2.5">
                      {activeLab.controlQuestions.map((question, idx) => (
                        <div
                          key={question}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
                        >
                          <span className="font-mono text-xs text-[#1D4ED8] mt-0.5 tabular-nums shrink-0">
                            0{idx + 1}.
                          </span>
                          <span>{question}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Interactive Grading Rubric Matrix */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
                Академічна прозорість
              </p>
              <h3 className="text-xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0D1117]">
                Калькулятор оцінювання за рубрикатором
              </h3>
            </div>

            <div className="bg-white border border-black/10 rounded-xl px-5 py-3 flex items-center gap-4 self-start sm:self-auto">
              <div>
                <div className="text-[11px] font-medium text-[#64748B]">
                  Прогнозований результат
                </div>
                <div className="text-xs font-semibold text-[#0D1117]">{gradeVerdict}</div>
              </div>
              <div className="font-mono text-2xl font-bold text-[#1D4ED8] tabular-nums">
                {totalScore}
                <span className="text-sm font-normal text-[#64748B]">/100</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-black/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-black/8 bg-[#F6F6F4] text-xs font-semibold text-[#475569]">
                    <th className="py-3.5 px-5 w-64">Критерій оцінювання</th>
                    <th className="py-3.5 px-4">Початковий (10 б.)</th>
                    <th className="py-3.5 px-4">Достатній (16 б.)</th>
                    <th className="py-3.5 px-4">Високий (21 б.)</th>
                    <th className="py-3.5 px-4">Еталонний (25 б.)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8 text-xs">
                  {RUBRIC_CRITERIA.map((crit) => {
                    const currentVal = selectedLevels[crit.id];
                    return (
                      <tr key={crit.id}>
                        <td className="py-4 px-5 align-top">
                          <div className="font-bold text-sm text-[#0D1117]">
                            {crit.name}
                          </div>
                          <div className="font-mono text-[11px] text-[#64748B] mt-1 tabular-nums">
                            Вага: {crit.weight} балів
                          </div>
                        </td>
                        {crit.levels.map((lvl) => {
                          const isSelected = currentVal === lvl.points;
                          return (
                            <td key={lvl.level} className="p-2.5 align-top">
                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedLevels((prev) => ({
                                    ...prev,
                                    [crit.id]: lvl.points,
                                  }))
                                }
                                className={`w-full h-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#1D4ED8]/8 border-[#1D4ED8] text-[#0D1117]'
                                    : 'bg-transparent border-transparent hover:bg-[#F6F6F4] text-[#475569]'
                                }`}
                              >
                                <div className="flex items-center justify-between mb-1.5">
                                  <span
                                    className={`font-semibold ${
                                      isSelected ? 'text-[#1D4ED8]' : 'text-[#0D1117]'
                                    }`}
                                  >
                                    {lvl.level}
                                  </span>
                                  <span className="font-mono tabular-nums font-semibold">
                                    {lvl.points}
                                  </span>
                                </div>
                                <p className="leading-relaxed text-[11px] opacity-90">
                                  {lvl.description}
                                </p>
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
