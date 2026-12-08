import { useEffect, useState } from 'react';
import { COURSE_MODULES } from './data/courseData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CurriculumSection } from './components/CurriculumSection';
import { VideoStudioSection } from './components/VideoStudioSection';
import { DiffusionLabSection } from './components/DiffusionLabSection';
import { PracticeRubricSection } from './components/PracticeRubricSection';
import { InstructorFooter } from './components/InstructorFooter';

const PROGRESS_STORAGE_KEY = 'mst_ai_design_completed_modules_v1';

export default function App() {
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors
    }
  }, [completedIds]);

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F4] text-[#0D1117]">
      <Header />
      <main className="flex-1">
        <HeroSection
          completedCount={completedIds.length}
          totalModules={COURSE_MODULES.length}
        />
        <CurriculumSection
          completedIds={completedIds}
          onToggleComplete={handleToggleComplete}
        />
        <VideoStudioSection />
        <DiffusionLabSection />
        <PracticeRubricSection />
        <InstructorFooter />
      </main>
    </div>
  );
}
