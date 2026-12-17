import React, { useMemo, useRef, useState } from 'react';
import {
  Search,
  ChevronDown,
  FileText,
  Copy,
  Check,
  ArrowRight,
  X,
} from 'lucide-react';
import {
  FULL_SYSTEM_PROMPT,
  INSTALLED_SKILLS,
  SKILL_CONFIG,
} from '../data/handbookData';
import type { MainTab } from './GeminiSidebar';

interface SkillsViewProps {
  onCopy: (text: string, message: string) => void;
  onNavigateTab: (tab: MainTab) => void;
  highlightedHotspot: string | null;
}

export const SkillsView: React.FC<SkillsViewProps> = ({
  onCopy,
  onNavigateTab,
  highlightedHotspot,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [subTab, setSubTab] = useState<'Discover' | 'Connectors' | 'Skills'>('Skills');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('bacsygiadinh');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return INSTALLED_SKILLS;
    return INSTALLED_SKILLS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleCopyField = (key: string, text: string, msg: string) => {
    onCopy(text, msg);
    setCopiedField(key);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const scrollToForm = () => {
    setSubTab('Skills');
    setSelectedSkillId('bacsygiadinh');
    window.setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const selectedSkill =
    INSTALLED_SKILLS.find((s) => s.id === selectedSkillId) || INSTALLED_SKILLS[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Simulated Gemini Top Sub-Nav */}
      <div className="flex items-center justify-center">
        <div
          className="inline-flex items-center gap-1 p-1 bg-[#EFE9DD] rounded-xl border border-[#D8D0C2]"
          role="tablist"
          aria-label="Mục trong thư viện Gemini"
        >
          {(['Discover', 'Connectors', 'Skills'] as const).map((tab) => {
            const active = subTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab)}
                className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1E1C1A] text-white'
                    : 'text-[#57524A] hover:text-[#1A1918]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {subTab !== 'Skills' ? (
        <div className="rounded-2xl border border-[#D8D0C2] bg-[#FAF7F1] p-8 text-center space-y-3">
          <h3 className="text-base font-semibold text-[#1A1918]">
            Mục {subTab} trong Gemini
          </h3>
          <p className="text-sm text-[#57524A] max-w-md mx-auto leading-relaxed">
            {subTab === 'Discover'
              ? 'Discover giới thiệu các kỹ năng công cộng do Google và cộng đồng chia sẻ. Để tự tạo trợ lý Bác sĩ Gia đình, bạn chuyển sang thẻ Skills.'
              : 'Connectors kết nối Gemini với Google Workspace hoặc ứng dụng ngoài. Trợ lý y khoa được cài đặt trong mục Skills.'}
          </p>
          <button
            type="button"
            onClick={() => setSubTab('Skills')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F25C05] text-white text-sm font-semibold hover:bg-[#D94E04] transition-colors"
          >
            <span>Quay lại thẻ Skills</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <>
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#57524A]">
                <span>Gemini Library</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F25C05] font-semibold">
                  Gọi nhanh bằng @bacsygiadinh
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#1A1918]">
                Skills
              </h2>
              <p className="text-sm text-[#57524A]">
                Thêm hoặc tạo mới Skill để mở rộng khả năng chuyên môn của Gemini
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 text-[#6E675C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm Skill..."
                  aria-label="Tìm kiếm Skill"
                  className="w-full pl-9 pr-8 py-2 rounded-lg bg-[#FAF7F1] border border-[#D8D0C2] text-sm text-[#1A1918] placeholder:text-[#8A8275] focus:bg-white focus:border-[#F25C05] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E675C] hover:text-[#1A1918]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                id="hotspot-create-skill"
                type="button"
                onClick={scrollToForm}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F25C05] hover:bg-[#D94E04] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  highlightedHotspot === 'hotspot-create-skill' ? 'pulse-hotspot' : ''
                }`}
              >
                <span>Create</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Installed List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-[#57524A]">
              <span className="font-semibold text-[#1A1918] tabular-nums">
                Đã cài đặt ({filteredSkills.length})
              </span>
              <span>Bấm vào thẻ bất kỳ để xem chi tiết</span>
            </div>

            {filteredSkills.length === 0 ? (
              <div className="rounded-xl border border-[#D8D0C2] bg-[#FAF7F1] p-6 text-center space-y-2">
                <p className="text-sm font-medium text-[#1A1918]">
                  Không tìm thấy Skill khớp với “{searchQuery}”
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-[#F25C05] hover:underline"
                >
                  Hiển thị lại tất cả Skill
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredSkills.map((skill) => {
                  const isSelected = selectedSkill.id === skill.id;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => {
                        setSelectedSkillId(skill.id);
                        if (skill.isFeatured) scrollToForm();
                      }}
                      className={`text-left flex items-center justify-between gap-3 p-4 rounded-xl border transition-colors ${
                        isSelected
                          ? 'bg-[#F25C05]/8 border-[#F25C05]'
                          : 'bg-[#FAF7F1] border-[#D8D0C2] hover:bg-[#EFE9DD]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
                            skill.isFeatured
                              ? 'bg-white border-[#F25C05]/40 text-[#F25C05]'
                              : 'bg-white border-[#D8D0C2] text-[#3F3C37]'
                          }`}
                        >
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="font-semibold text-[#1A1918] truncate">
                              {skill.name}
                            </span>
                            {skill.isFeatured && (
                              <span className="text-xs text-[#F25C05] font-semibold whitespace-nowrap">
                                · Mẫu khuyên dùng
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#57524A] truncate mt-0.5">
                            {skill.description}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#6E675C] shrink-0">
                        {isSelected ? 'Đang chọn' : 'Xem'}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {!selectedSkill.isFeatured && (
              <p className="text-xs text-[#57524A] pt-1">
                Đang xem <strong className="text-[#1A1918]">{selectedSkill.name}</strong> —{' '}
                {selectedSkill.triggerHint}. Hãy chọn{' '}
                <strong className="text-[#F25C05]">bacsygiadinh</strong> để lấy bộ dữ liệu cài đặt bên dưới.
              </p>
            )}
          </div>

          {/* Skill Creation Form */}
          <div
            ref={formRef}
            id="skill-form-panel"
            className="rounded-2xl border border-[#1E1C1A]/20 bg-[#FAF7F1] p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#D8D0C2]">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#1A1918]">
                  Biểu mẫu tạo Skill mới trong Gemini
                </h3>
                <p className="text-xs sm:text-sm text-[#57524A]">
                  Sao chép từng trường bên dưới rồi dán vào màn hình Create Skill trên Gemini.
                </p>
              </div>
              <div className="text-xs text-[#3F3C37]">
                Gọi trong chat bằng{' '}
                <code className="font-mono font-semibold text-[#F25C05] bg-white px-2 py-1 rounded border border-[#D8D0C2]">
                  @bacsygiadinh
                </code>
              </div>
            </div>

            {/* Field 1: Name */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="skill-name-input"
                  className="text-xs font-semibold text-[#3F3C37]"
                >
                  Tên Skill (Name)
                </label>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyField('skill-name', SKILL_CONFIG.name, 'Đã sao chép tên Skill!')
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F25C05] hover:text-[#D94E04] transition-colors"
                >
                  {copiedField === 'skill-name' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao chép tên</span>
                    </>
                  )}
                </button>
              </div>
              <input
                id="skill-name-input"
                type="text"
                readOnly
                value={SKILL_CONFIG.name}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D8D0C2] text-sm font-mono font-semibold text-[#1A1918] focus:outline-none"
              />
            </div>

            {/* Field 2: Description */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#3F3C37]">
                  Mô tả kích hoạt (Description — giúp Gemini tự nhận diện ngữ cảnh)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyField(
                      'skill-desc',
                      SKILL_CONFIG.description,
                      'Đã sao chép mô tả Skill!'
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F25C05] hover:text-[#D94E04] transition-colors shrink-0"
                >
                  {copiedField === 'skill-desc' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao chép mô tả</span>
                    </>
                  )}
                </button>
              </div>
              <div className="w-full px-4 py-3 rounded-xl bg-white border border-[#D8D0C2] text-sm text-[#3F3C37] leading-relaxed">
                {SKILL_CONFIG.description}
              </div>
            </div>

            {/* Field 3: Instructions */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#3F3C37]">
                  Hướng dẫn chuyên môn (Instructions — System Prompt 8 mục)
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigateTab('prompt')}
                    className="text-xs font-medium text-[#57524A] hover:text-[#1A1918] underline underline-offset-4"
                  >
                    Đọc chi tiết 8 mục
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyField(
                        'skill-prompt',
                        FULL_SYSTEM_PROMPT,
                        'Đã sao chép toàn bộ System Prompt 8 mục!'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1E1C1A] hover:bg-[#33302D] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    {copiedField === 'skill-prompt' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#F25C05]" />
                        <span>Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#F25C05]" />
                        <span>Sao chép toàn bộ Prompt</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div className="w-full p-4 rounded-xl bg-[#1E1C1A] text-[#E6E0D4] text-xs font-mono leading-relaxed max-h-48 overflow-y-auto custom-scroll">
                <p className="text-[#9E9587] mb-2">
                  // Tóm tắt cấu trúc 8 mục (bấm “Sao chép toàn bộ Prompt” để lấy đầy đủ 100% nội dung)
                </p>
                <div className="space-y-1">
                  <div># 1. VAI TRÒ &amp; ĐỊNH VỊ CHUYÊN MÔN</div>
                  <div># 2. NGUYÊN TẮC TƯ DUY LÂM SÀNG &amp; KHAI THÁC THÔNG TIN</div>
                  <div># 3. TIÊU CHUẨN BẰNG CHỨNG KHOA HỌC</div>
                  <div># 4. QUY CHUẨN CHUYÊN SÂU VỀ DINH DƯỠNG &amp; LỢI KHUẨN (Strain-specific)</div>
                  <div># 5. XÉT NGHIỆM &amp; DIỄN GIẢI DỮ LIỆU</div>
                  <div># 6. THỰC PHẨM BỔ SUNG &amp; THUỐC</div>
                  <div># 7. AN TOÀN Y KHOA &amp; GIỚI HẠN</div>
                  <div># 8. PHONG CÁCH &amp; CẤU TRÚC PHẢN HỒI (5 phần / Phác đồ 3 tầng)</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
