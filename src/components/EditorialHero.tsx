import React from 'react';
import {
  FileCheck2,
  ShieldAlert,
  BookOpenCheck,
  Microscope,
  Sprout,
  Layers,
  Ban,
  AlertTriangle,
  RefreshCw,
  SlidersHorizontal,
  TrendingUp,
  Clock,
  Play,
} from 'lucide-react';
import type { MainTab } from './GeminiSidebar';

interface EditorialHeroProps {
  onJumpToSimulator: (tab: MainTab, startTour?: boolean) => void;
  onJumpToPromptSection: (sectionId: string) => void;
}

const CORE_PILLARS = [
  {
    num: 1,
    icon: FileCheck2,
    title: 'Đối chiếu hồ sơ nền',
    desc: 'Kiểm tra bệnh nền, thuốc & dị ứng từng thành viên trước khi trả lời.',
    sectionId: 'sec-2',
  },
  {
    num: 2,
    icon: ShieldAlert,
    title: 'Sàng lọc dấu hiệu đỏ',
    desc: 'Nhận diện sớm tình huống nguy hiểm cần đi cấp cứu ngay.',
    sectionId: 'sec-7',
  },
  {
    num: 3,
    icon: BookOpenCheck,
    title: 'Y học thực chứng',
    desc: 'Phân tầng độ tin cậy rõ ràng, loại bỏ kinh nghiệm truyền miệng.',
    sectionId: 'sec-3',
  },
  {
    num: 4,
    icon: Microscope,
    title: 'Lợi khuẩn cấp độ chủng',
    desc: 'Chỉ rõ Chi – Loài – Chủng, liều CFU & thời điểm uống tối ưu.',
    sectionId: 'sec-4',
  },
  {
    num: 5,
    icon: Sprout,
    title: 'Bản địa hóa dinh dưỡng',
    desc: 'Ưu tiên thực phẩm tươi sống & món lên men tự nhiên tại Việt Nam.',
    sectionId: 'sec-4',
  },
  {
    num: 6,
    icon: Layers,
    title: 'Phác đồ hành động 3 tầng',
    desc: 'Nền tảng, cá nhân hóa chuyên sâu & mốc theo dõi 2–12 tuần.',
    sectionId: 'sec-8',
  },
];

const CLINICAL_FILTERS = [
  {
    num: 1,
    icon: Ban,
    text: 'Không vội kê men vi sinh ngay',
  },
  {
    num: 2,
    icon: AlertTriangle,
    text: 'Rà soát tương tác thuốc & bệnh nền',
  },
  {
    num: 3,
    icon: RefreshCw,
    text: 'Hỏi 2–4 câu sàng lọc trước',
  },
  {
    num: 4,
    icon: SlidersHorizontal,
    text: 'Loại bỏ xét nghiệm tràn lan',
  },
  {
    num: 5,
    icon: TrendingUp,
    text: 'Theo dõi chỉ số sau 2–12 tuần',
  },
];

export const EditorialHero: React.FC<EditorialHeroProps> = ({
  onJumpToSimulator,
  onJumpToPromptSection,
}) => {
  return (
    <section
      aria-label="Tổng quan kiến trúc Trợ lý Bác sĩ Gia đình"
      className="relative rounded-3xl border border-[#D8D0C2] bg-[#F4EFE6] paper-grain overflow-hidden p-5 sm:p-8 lg:p-10 shadow-xs space-y-8"
    >
      {/* Top Poster Masthead */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#D8D0C2]/90">
        <div className="space-y-2">
          <p className="text-sm sm:text-base font-semibold text-[#1A1918] tracking-tight">
            Trợ lý Bác sĩ Gia đình &amp; Hệ vi sinh
          </p>
          <div className="w-16 h-[3px] bg-[#F25C05]" />
        </div>

        <div className="flex items-start gap-4 sm:ml-auto">
          <div className="pl-3.5 border-l border-[#1A1918]/30 text-xs sm:text-[13px] leading-snug text-[#1A1918] max-w-[240px]">
            Biến tri thức y khoa thành hành động chăm sóc{' '}
            <span className="font-bold text-[#F25C05]">tỉnh táo</span> và{' '}
            <span className="font-bold text-[#F25C05]">chuẩn mực.</span>
          </div>
          <div className="px-3 py-2 rounded-xl bg-[#F25C05] text-white text-center shrink-0">
            <div className="font-display text-lg font-bold leading-none tracking-wide">
              GEMINI
            </div>
            <div className="text-[10px] font-medium opacity-95 mt-0.5 leading-tight">
              Clinical Guide
            </div>
          </div>
        </div>
      </div>

      {/* Main Balanced Two-Column Layout (Typography + 6 Capabilities Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column: Oversized Display Title + Subtitle + Pull-Quote */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h1 className="font-display font-extrabold uppercase text-[48px] sm:text-[60px] xl:text-[68px] leading-[0.88] tracking-tight text-[#1A1918] text-balance">
              <span className="block">BÁC SĨ</span>
              <span className="block">GIA ĐÌNH</span>
              <span className="block text-[#F25C05]">MICROBIOME</span>
            </h1>

            <div className="pt-1 space-y-1">
              <p className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-[#1A1918]">
                NHÌN THẤU CĂN NGUYÊN
              </p>
              <ul className="text-xs sm:text-sm text-[#3F3C37] space-y-0.5">
                <li>– Hiểu giới hạn của thực phẩm bổ sung</li>
                <li>– Cá nhân hóa theo hồ sơ &amp; hệ vi sinh</li>
              </ul>
            </div>
          </div>

          {/* Editorial Pull-Quote */}
          <div className="pt-4 border-t border-[#D8D0C2] space-y-3">
            <div className="w-16 h-[3px] bg-[#F25C05]" />
            <p className="text-base sm:text-lg font-bold text-[#1A1918] leading-snug text-balance">
              Y học gia đình không chỉ là kê đơn thật nhanh, mà là biết khi nào cần{' '}
              <span className="text-[#F25C05]">lắng nghe &amp; dừng lại.</span>
            </p>
          </div>
        </div>

        {/* Right Column: 6 Core Capabilities Architectural Matrix */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#1E1C1A] text-white font-display text-sm sm:text-base font-bold uppercase tracking-wider">
              6 NĂNG LỰC CỐT LÕI
            </div>
            <span className="text-xs text-[#57524A]">
              Chọn một năng lực để xem chi tiết cấu hình
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            {CORE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => onJumpToPromptSection(item.sectionId)}
                  className="text-left p-4 rounded-2xl bg-[#FAF7F1] border border-[#D8D0C2] hover:border-[#F25C05] hover:bg-white transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-6 h-6 rounded-full bg-[#F25C05] text-white text-xs font-bold tabular-nums flex items-center justify-center shrink-0">
                      {item.num}
                    </span>
                    <Icon className="w-5 h-5 text-[#1A1918] group-hover:text-[#F25C05] transition-colors stroke-[2]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#1A1918] group-hover:text-[#F25C05] transition-colors leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#57524A] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Width 5-Principle Filter Matrix */}
      <div className="relative pt-4">
        <div className="mx-auto w-fit px-5 py-1.5 rounded-full bg-[#1E1C1A] text-white text-center relative z-10 -mb-4">
          <span className="font-display text-sm sm:text-base font-bold uppercase tracking-wider block leading-none">
            BỘ LỌC LÂM SÀNG Y KHOA
          </span>
        </div>

        <div className="rounded-xl border border-[#1E1C1A]/35 bg-[#FAF7F1] pt-6 pb-4 px-3 sm:px-5">
          <p className="text-center text-xs font-medium text-[#57524A] italic mb-4">
            5 nguyên tắc kiểm định sáng suốt
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#D8D0C2]">
            {CLINICAL_FILTERS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="flex flex-col items-center text-center px-3 py-2.5 sm:py-1 gap-2"
                >
                  <span className="w-5 h-5 rounded-full bg-[#F25C05] text-white text-[11px] font-bold tabular-nums flex items-center justify-center">
                    {item.num}
                  </span>
                  <Icon className="w-5 h-5 text-[#1A1918] stroke-[2]" />
                  <p className="text-xs font-medium text-[#1A1918] leading-snug">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Dual Action Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-8 rounded-full bg-[#1E1C1A] text-white px-5 py-3 flex items-center gap-3.5">
          <div className="w-8 h-8 rounded-full border-2 border-[#F25C05] text-[#F25C05] flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-bold uppercase tracking-wider leading-tight">
              CỔNG QUYẾT ĐỊNH Y KHOA
            </p>
            <p className="text-xs text-[#D5CEC2] italic truncate">
              Không phải triệu chứng nào cũng cần bổ sung men vi sinh ngay.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onJumpToSimulator('skills', true)}
          className="sm:col-span-4 rounded-full bg-[#F25C05] hover:bg-[#D94E04] text-white px-5 py-3 flex items-center gap-3 transition-colors text-left group"
        >
          <Play className="w-5 h-5 fill-[#1E1C1A] text-[#1E1C1A] shrink-0 group-hover:translate-x-0.5 transition-transform" />
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-bold leading-tight">
              Cài đặt trong 5 phút
            </p>
            <p className="text-[11px] text-white/90 leading-tight mt-0.5">
              Bấm để mở mô phỏng Skill &amp; Gem bên dưới
            </p>
          </div>
        </button>
      </div>
    </section>
  );
};
