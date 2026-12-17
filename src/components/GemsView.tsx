import React, { useState } from 'react';
import {
  Copy,
  Check,
  FilePlus2,
  FileText,
  Settings2,
  ChevronRight,
  Info,
} from 'lucide-react';
import {
  FULL_SYSTEM_PROMPT,
  GEM_CONFIG,
  KNOWLEDGE_DOCS,
  type KnowledgeDoc,
} from '../data/handbookData';
import type { MainTab } from './GeminiSidebar';

interface GemsViewProps {
  onCopy: (text: string, message: string) => void;
  onOpenSettings: () => void;
  onNavigateTab: (tab: MainTab) => void;
  onScrollToProfile: () => void;
  highlightedHotspot: string | null;
}

export const GemsView: React.FC<GemsViewProps> = ({
  onCopy,
  onOpenSettings,
  onScrollToProfile,
  highlightedHotspot,
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeDoc, setActiveDoc] = useState<KnowledgeDoc | null>(KNOWLEDGE_DOCS[0]);

  const handleCopy = (key: string, text: string, msg: string) => {
    onCopy(text, msg);
    setCopiedField(key);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Contextual Hint Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FAF7F1] border border-[#D8D0C2]">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#1E1C1A] text-[#F25C05] flex items-center justify-center shrink-0">
            <Settings2 className="w-4 h-4" />
          </div>
          <p className="text-xs sm:text-sm text-[#3F3C37] leading-relaxed">
            <strong className="font-semibold text-[#1A1918]">Đường dẫn trên Gemini:</strong>{' '}
            Nhấn biểu tượng <strong>Settings</strong> ở góc dưới trái thanh bên → chọn{' '}
            <strong className="text-[#F25C05]">Gems</strong> → chọn <strong>New Gem</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-[#EFE9DD] text-[#1A1918] border border-[#D8D0C2] text-xs font-semibold transition-colors shrink-0 whitespace-nowrap"
        >
          <span className="animate-bounce-x inline-block text-[#F25C05]">←</span>
          <span>Mở thử menu Settings</span>
        </button>
      </div>

      {/* Gem Creator Workspace */}
      <div className="rounded-2xl border border-[#D8D0C2] bg-[#FAF7F1] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 bg-[#EFE9DD] border-b border-[#D8D0C2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#57524A]">
              <span>Gem Manager</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F25C05] font-semibold">Khuyên dùng cho cả gia đình</span>
            </div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#1A1918] mt-0.5">
              Create a Gem
            </h2>
          </div>
          <button
            type="button"
            onClick={onScrollToProfile}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#F25C05] hover:underline"
          >
            <span>Chuẩn bị mẫu Hồ sơ gia đình</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6 bg-white">
          {/* Name */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="gem-name-input"
                className="text-xs font-semibold text-[#3F3C37]"
              >
                Tên Gem (Name)
              </label>
              <button
                type="button"
                onClick={() =>
                  handleCopy('gem-name', GEM_CONFIG.name, 'Đã sao chép tên Gem!')
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F25C05] hover:text-[#D94E04]"
              >
                {copiedField === 'gem-name' ? (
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
              id="gem-name-input"
              type="text"
              readOnly
              value={GEM_CONFIG.name}
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F1] border border-[#D8D0C2] text-sm font-semibold text-[#1A1918] focus:outline-none"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#3F3C37]">
                Mô tả (Description)
              </span>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'gem-desc',
                    GEM_CONFIG.description,
                    'Đã sao chép mô tả Gem!'
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F25C05] hover:text-[#D94E04]"
              >
                {copiedField === 'gem-desc' ? (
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
            <div className="w-full px-4 py-3 rounded-xl bg-[#FAF7F1] border border-[#D8D0C2] text-sm text-[#3F3C37] leading-relaxed">
              {GEM_CONFIG.description}
            </div>
          </div>

          {/* Instructions */}
          <div
            id="hotspot-gem-prompt"
            className={`space-y-2.5 p-4 rounded-xl bg-[#FAF7F1] border border-[#D8D0C2] transition-colors ${
              highlightedHotspot === 'hotspot-gem-prompt' ? 'pulse-hotspot' : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-semibold text-[#1A1918]">
                  Hướng dẫn (Instructions — System Prompt 8 mục)
                </h3>
                <p className="text-xs text-[#57524A] mt-0.5">
                  Dán toàn bộ 8 mục để khóa chặt tư duy lâm sàng, quy chuẩn lợi khuẩn cấp độ chủng và cảnh báo y khoa.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'gem-prompt',
                    FULL_SYSTEM_PROMPT,
                    'Đã sao chép toàn bộ System Prompt 8 mục!'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1E1C1A] hover:bg-[#33302D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {copiedField === 'gem-prompt' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#F25C05]" />
                    <span>Đã sao chép Prompt</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#F25C05]" />
                    <span>Sao chép System Prompt 8 mục</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Knowledge Section */}
          <div
            id="hotspot-gem-knowledge"
            className={`space-y-4 p-4 sm:p-5 rounded-xl bg-[#F4EFE6] border border-[#D8D0C2] transition-colors ${
              highlightedHotspot === 'hotspot-gem-knowledge' ? 'pulse-hotspot' : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xs font-semibold text-[#1A1918]">
                  Kiến thức đính kèm (Knowledge)
                </h3>
                <p className="text-xs text-[#57524A] mt-0.5">
                  Tải lên hồ sơ sức khỏe gia đình để Gem tự động đối chiếu trước mỗi câu trả lời.
                </p>
              </div>
              <button
                type="button"
                onClick={onScrollToProfile}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F25C05] hover:bg-[#D94E04] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                <span>Tạo / Điền hồ sơ mẫu</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {KNOWLEDGE_DOCS.map((doc) => {
                const isActive = activeDoc?.id === doc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setActiveDoc(doc)}
                    className={`text-left flex items-start gap-3 p-3 rounded-xl border transition-colors ${
                      isActive
                        ? 'bg-white border-[#F25C05]'
                        : 'bg-[#FAF7F1] border-[#D8D0C2] hover:bg-white'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EFE9DD] border border-[#D8D0C2] flex items-center justify-center shrink-0 text-[#1A1918]">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-[#1A1918] truncate">
                          {doc.filename}
                        </span>
                        <span className="text-[11px] text-[#6E675C] shrink-0">
                          · {doc.format}
                        </span>
                      </div>
                      <p className="text-xs text-[#57524A] mt-0.5 line-clamp-2">
                        {doc.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {activeDoc && (
              <div className="p-3.5 rounded-xl bg-white border border-[#D8D0C2] text-xs text-[#3F3C37] space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-[#1A1918]">
                  <Info className="w-3.5 h-3.5 text-[#F25C05]" />
                  <span>Vai trò của tệp {activeDoc.filename}:</span>
                </div>
                <p className="whitespace-pre-line leading-relaxed text-[#57524A]">
                  {activeDoc.previewText}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
