import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  X,
} from 'lucide-react';
import { EditorialHero } from './components/EditorialHero';
import { GeminiSidebar, type MainTab } from './components/GeminiSidebar';
import { SkillsView } from './components/SkillsView';
import { GemsView } from './components/GemsView';
import { PromptProfileView } from './components/PromptProfileView';

interface TourStep {
  badge: string;
  text: string;
  tab: MainTab;
  settingsOpen: boolean;
  hotspotId: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    badge: 'Bước 1/5',
    text: 'Ở thẻ Skills, bấm “Create” để mở biểu mẫu tạo kỹ năng gọi nhanh @bacsygiadinh trong mọi cuộc trò chuyện.',
    tab: 'skills',
    settingsOpen: false,
    hotspotId: 'hotspot-create-skill',
  },
  {
    badge: 'Bước 2/5',
    text: 'Để tạo không gian lưu hồ sơ sức khỏe lâu dài cho cả nhà, bấm biểu tượng bánh răng Settings ở góc dưới trái.',
    tab: 'gems',
    settingsOpen: false,
    hotspotId: 'hotspot-settings-btn',
  },
  {
    badge: 'Bước 3/5',
    text: 'Trong menu Settings vừa mở, chọn mục “Gems” để vào Gem Manager.',
    tab: 'gems',
    settingsOpen: true,
    hotspotId: 'hotspot-gems-item',
  },
  {
    badge: 'Bước 4/5',
    text: 'Sao chép và dán toàn bộ System Prompt 8 mục vào ô “Hướng dẫn (Instructions)” của Gem.',
    tab: 'gems',
    settingsOpen: false,
    hotspotId: 'hotspot-gem-prompt',
  },
  {
    badge: 'Bước 5/5',
    text: 'Tải tệp Ho_So_Suc_Khoe_Nen.docx vào mục Knowledge để trợ lý tự đối chiếu bệnh nền và thuốc đang dùng.',
    tab: 'gems',
    settingsOpen: false,
    hotspotId: 'hotspot-gem-knowledge',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('skills');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [externalSectionId, setExternalSectionId] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const simulatorRef = useRef<HTMLDivElement | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (text: string, message: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          showToast(message);
          return;
        }
      } catch {
        // Fallback below
      }
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy');
        showToast(message);
      } catch {
        showToast('Vui lòng bôi đen văn bản và nhấn Ctrl+C.');
      }
      document.body.removeChild(ta);
    },
    [showToast]
  );

  const currentTourStep = tourIndex !== null ? TOUR_STEPS[tourIndex] : null;
  const highlightedHotspot = currentTourStep ? currentTourStep.hotspotId : null;

  useEffect(() => {
    if (!currentTourStep) return;
    setActiveTab(currentTourStep.tab);
    setSettingsOpen(currentTourStep.settingsOpen);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(currentTourStep.hotspotId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [currentTourStep]);

  const startTour = () => {
    setSidebarCollapsed(false);
    setTourIndex(0);
    simulatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const stopTour = () => {
    setTourIndex(null);
    setSettingsOpen(false);
  };

  const nextTour = () => {
    if (tourIndex === null) return;
    if (tourIndex < TOUR_STEPS.length - 1) {
      setTourIndex(tourIndex + 1);
    } else {
      stopTour();
      showToast('Hoàn thành 5 bước hướng dẫn cài đặt!');
    }
  };

  const prevTour = () => {
    if (tourIndex === null || tourIndex <= 0) return;
    setTourIndex(tourIndex - 1);
  };

  const handleJumpToSimulator = (tab: MainTab, shouldStartTour?: boolean) => {
    setActiveTab(tab);
    setSettingsOpen(false);
    if (shouldStartTour) {
      setSidebarCollapsed(false);
      setTourIndex(0);
    }
    window.setTimeout(() => {
      simulatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleJumpToPromptSection = (sectionId: string) => {
    setActiveTab('prompt');
    setExternalSectionId(sectionId);
    setSettingsOpen(false);
    window.setTimeout(() => {
      simulatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleScrollToProfile = () => {
    setActiveTab('prompt');
    setSettingsOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById('ho-so-mau-section');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EFE6] text-[#1A1918]">
      {/* Sticky Top Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 bg-[#FAF7F1]/95 backdrop-blur-md border-b border-[#D8D0C2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#1A1918] whitespace-nowrap shrink-0"
          >
            Cẩm nang Gemini Y khoa
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Điều hướng phần cài đặt"
            className="hidden md:flex items-center gap-6 text-sm font-semibold"
          >
            <button
              type="button"
              onClick={() => handleJumpToSimulator('skills')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'skills'
                  ? 'border-[#F25C05] text-[#F25C05]'
                  : 'border-transparent text-[#57524A] hover:text-[#1A1918]'
              }`}
            >
              1. Tạo Skill
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSimulator('gems')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'gems'
                  ? 'border-[#F25C05] text-[#F25C05]'
                  : 'border-transparent text-[#57524A] hover:text-[#1A1918]'
              }`}
            >
              2. Tạo Gem
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSimulator('prompt')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'prompt'
                  ? 'border-[#F25C05] text-[#F25C05]'
                  : 'border-transparent text-[#57524A] hover:text-[#1A1918]'
              }`}
            >
              3. Prompt &amp; Hồ sơ
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={tourIndex !== null ? stopTour : startTour}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F25C05] hover:bg-[#D94E04] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Compass className="w-4 h-4" />
              <span>{tourIndex !== null ? 'Đang hướng dẫn' : 'Hướng dẫn từng bước'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Section Switcher */}
        <div className="md:hidden border-t border-[#E5DDD0] px-4 py-2 flex items-center gap-2 overflow-x-auto bg-[#FAF7F1]">
          {(
            [
              { id: 'skills', label: '1. Tạo Skill' },
              { id: 'gems', label: '2. Tạo Gem' },
              { id: 'prompt', label: '3. Prompt & Hồ sơ' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJumpToSimulator(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeTab === item.id
                  ? 'bg-[#1E1C1A] text-white'
                  : 'text-[#57524A] hover:bg-[#EFE9DD]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Guided Tour Banner */}
        {currentTourStep && (
          <div className="bg-[#1E1C1A] text-white border-t border-[#33302D] px-4 sm:px-6 py-2.5">
            <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono font-bold text-[#F25C05] tabular-nums shrink-0">
                  {currentTourStep.badge}
                </span>
                <span className="text-[#6E675C]" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium leading-snug text-[#F4EFE6]">
                  {currentTourStep.text}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0 ml-auto">
                <button
                  type="button"
                  onClick={prevTour}
                  disabled={tourIndex === 0}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2C2926] border border-[#3E3A35] text-[#E6E0D4] hover:bg-[#3A3632] disabled:opacity-40 font-medium transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Trước</span>
                </button>
                <button
                  type="button"
                  onClick={nextTour}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#F25C05] hover:bg-[#D94E04] text-white font-semibold transition-colors"
                >
                  <span>
                    {tourIndex === TOUR_STEPS.length - 1 ? 'Hoàn thành' : 'Tiếp theo'}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={stopTour}
                  aria-label="Đóng hướng dẫn"
                  className="p-1.5 rounded-lg text-[#9E9587] hover:text-white hover:bg-[#2C2926] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-8">
        {/* Editorial Poster Overview */}
        <EditorialHero
          onJumpToSimulator={handleJumpToSimulator}
          onJumpToPromptSection={handleJumpToPromptSection}
        />

        {/* Interactive Gemini Setup Studio */}
        <section ref={simulatorRef} id="simulator-studio" className="space-y-4 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F25C05]">
                Không gian thực hành cài đặt
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#1A1918]">
                MÔ PHỎNG GOOGLE GEMINI &amp; SAO CHÉP NHANH
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#EAE3D5] rounded-xl border border-[#D8D0C2] self-start sm:self-auto">
              {(
                [
                  { id: 'skills', label: '1. Tạo Skill' },
                  { id: 'gems', label: '2. Tạo Gem' },
                  { id: 'prompt', label: '3. Prompt & Hồ sơ' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(t.id);
                    setSettingsOpen(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeTab === t.id
                      ? 'bg-[#1E1C1A] text-white'
                      : 'text-[#57524A] hover:text-[#1A1918]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#D8D0C2] overflow-hidden flex flex-col md:flex-row min-h-[680px]">
            <GeminiSidebar
              activeTab={activeTab}
              onSelectTab={(tab) => {
                setActiveTab(tab);
                setSettingsOpen(false);
              }}
              settingsOpen={settingsOpen}
              onToggleSettings={() => setSettingsOpen((o) => !o)}
              onCloseSettings={() => setSettingsOpen(false)}
              highlightedHotspot={highlightedHotspot}
              onTriggerHint={showToast}
              collapsed={sidebarCollapsed}
              onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
            />

            <div className="flex-1 bg-white overflow-y-auto custom-scroll p-4 sm:p-8 lg:p-10">
              {activeTab === 'skills' && (
                <SkillsView
                  onCopy={handleCopy}
                  onNavigateTab={setActiveTab}
                  highlightedHotspot={highlightedHotspot}
                />
              )}
              {activeTab === 'gems' && (
                <GemsView
                  onCopy={handleCopy}
                  onOpenSettings={() => setSettingsOpen(true)}
                  onNavigateTab={setActiveTab}
                  onScrollToProfile={handleScrollToProfile}
                  highlightedHotspot={highlightedHotspot}
                />
              )}
              {activeTab === 'prompt' && (
                <PromptProfileView
                  onCopy={handleCopy}
                  externalSectionId={externalSectionId}
                />
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="py-5 px-4 text-center text-xs text-[#57524A] border-t border-[#D8D0C2] bg-[#FAF7F1]">
        Lưu ý y khoa: Trợ lý AI hỗ trợ giáo dục sức khỏe, phân tích dữ liệu và gợi ý dinh dưỡng/hệ vi sinh — không thay thế thăm khám và chẩn đoán trực tiếp từ bác sĩ.
      </footer>

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-[#1E1C1A] text-white px-4 py-2.5 rounded-xl border border-[#F25C05]/40 shadow-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
          toastMessage
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <CheckCircle2 className="w-4 h-4 text-[#F25C05] shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
