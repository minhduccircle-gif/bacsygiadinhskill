import React, { useEffect, useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Download,
  FileCode2,
  BookOpenText,
  FlaskConical,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  DEFAULT_PROFILE_TEMPLATE,
  FULL_SYSTEM_PROMPT,
  PROMPT_SECTIONS,
  STRESS_TEST_CRITERIA,
  STRESS_TEST_PROMPT,
} from '../data/handbookData';

interface PromptProfileViewProps {
  onCopy: (text: string, message: string) => void;
  externalSectionId?: string | null;
}

interface ProfileFormState {
  memberLabel: string;
  demographics: string;
  history: string;
  allergies: string;
  meds: string;
  diet: string;
  sleepStress: string;
  labs: string;
  goal: string;
}

export const PromptProfileView: React.FC<PromptProfileViewProps> = ({
  onCopy,
  externalSectionId,
}) => {
  const [promptMode, setPromptMode] = useState<'sections' | 'raw'>('sections');
  const [activeSectionId, setActiveSectionId] = useState<string>(PROMPT_SECTIONS[0].id);
  const [profileMode, setProfileMode] = useState<'template' | 'builder'>('template');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checkedCriteria, setCheckedCriteria] = useState<Record<string, boolean>>({});
  const [showSampleReply, setShowSampleReply] = useState(false);

  useEffect(() => {
    if (externalSectionId) {
      setPromptMode('sections');
      setActiveSectionId(externalSectionId);
    }
  }, [externalSectionId]);

  const [form, setForm] = useState<ProfileFormState>({
    memberLabel: 'Bố / Mẹ / Bản thân',
    demographics: '38 tuổi · Nam · 172cm · 68kg · Vòng eo 84cm',
    history: 'Trào ngược dạ dày nhẹ năm 2023, gia đình có tiền sử tăng huyết áp',
    allergies: 'Không dị ứng thuốc; hạn chế sữa bò nguyên kem',
    meds: 'Vitamin D3 1000 IU (buổi sáng sau ăn)',
    diet: 'Ăn 3 bữa/ngày, hay đầy bụng sau bữa tối muộn, ít ăn rau lên men',
    sleepStress: 'Ngủ 6 giờ/đêm, hay thức giấc lúc 2–3h sáng, công việc văn phòng ít vận động',
    labs: 'LDL-C 3.4 mmol/L, Glucose lúc đói 5.3 mmol/L (10/2026)',
    goal: 'Ổn định tiêu hóa, ngủ sâu giấc và tối ưu chỉ số mỡ máu',
  });

  const generatedProfileText = useMemo(() => {
    if (profileMode === 'template') return DEFAULT_PROFILE_TEMPLATE;
    return `[THÀNH VIÊN - HỌ TÊN / VAI TRÒ: ${form.memberLabel || '...'}]
- Tuổi / Giới tính / Chiều cao / Cân nặng / Vòng eo: ${form.demographics || '...'}
- Tiền sử bệnh lý cá nhân & gia đình / Phẫu thuật: ${form.history || '...'}
- Dị ứng (thuốc, thực phẩm, thời tiết): ${form.allergies || '...'}
- Thuốc / Thực phẩm chức năng / Men vi sinh đang dùng (kèm liều lượng & giờ uống): ${form.meds || '...'}
- Thói quen ăn uống / Tiêu hóa (tần suất đi ngoài, đầy bụng, trào ngược...): ${form.diet || '...'}
- Giấc ngủ / Vận động / Mức độ stress hiện tại: ${form.sleepStress || '...'}
- Chỉ số xét nghiệm gần nhất cần lưu ý (ghi rõ ngày xét nghiệm): ${form.labs || '...'}
- Mục tiêu sức khỏe ưu tiên: ${form.goal || '...'}`;
  }, [form, profileMode]);

  const handleCopy = (key: string, text: string, msg: string) => {
    onCopy(text, msg);
    setCopiedId(key);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleDownloadProfile = () => {
    const blob = new Blob([generatedProfileText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ho_So_Suc_Khoe_Nen.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onCopy(generatedProfileText, 'Đã tải xuống tệp Ho_So_Suc_Khoe_Nen.txt!');
  };

  const activeSection =
    PROMPT_SECTIONS.find((s) => s.id === activeSectionId) || PROMPT_SECTIONS[0];

  const completedCount = STRESS_TEST_CRITERIA.filter(
    (c) => checkedCriteria[c.id]
  ).length;

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* 1. System Prompt 8 mục */}
      <section className="rounded-2xl border border-[#D8D0C2] bg-white overflow-hidden">
        <div className="px-5 sm:px-6 py-4 bg-[#1E1C1A] text-white flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs text-[#BEB5A6]">
              <span>System Prompt</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#F25C05] font-semibold">
                8 mục chuẩn y khoa
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide">
              Cấu hình tư duy lâm sàng &amp; Hệ vi sinh
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex bg-[#2C2926] p-1 rounded-lg border border-[#3E3A35]">
              <button
                type="button"
                onClick={() => setPromptMode('sections')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  promptMode === 'sections'
                    ? 'bg-[#3F3B36] text-white'
                    : 'text-[#C4BCB0] hover:text-white'
                }`}
              >
                <BookOpenText className="w-3.5 h-3.5" />
                <span>Đọc theo mục</span>
              </button>
              <button
                type="button"
                onClick={() => setPromptMode('raw')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  promptMode === 'raw'
                    ? 'bg-[#3F3B36] text-white'
                    : 'text-[#C4BCB0] hover:text-white'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>Văn bản đầy đủ</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                handleCopy(
                  'full-prompt',
                  FULL_SYSTEM_PROMPT,
                  'Đã sao chép toàn bộ System Prompt 8 mục!'
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#F25C05] hover:bg-[#D94E04] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {copiedId === 'full-prompt' ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Sao chép tất cả</span>
                </>
              )}
            </button>
          </div>
        </div>

        {promptMode === 'sections' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#D8D0C2]">
            {/* Chapter Outline */}
            <div className="lg:col-span-5 bg-[#FAF7F1] p-3 sm:p-4 space-y-1">
              {PROMPT_SECTIONS.map((sec) => {
                const active = sec.id === activeSection.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveSectionId(sec.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-colors flex items-start gap-3 ${
                      active
                        ? 'bg-white border border-[#F25C05] text-[#1A1918]'
                        : 'text-[#57524A] hover:bg-[#EFE9DD] border border-transparent'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold tabular-nums mt-0.5 shrink-0 ${
                        active ? 'text-[#F25C05]' : 'text-[#8A8275]'
                      }`}
                    >
                      {sec.number}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold truncate">
                        {sec.title}
                      </p>
                      <p className="text-xs text-[#6E675C] line-clamp-1 mt-0.5">
                        {sec.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Section Content */}
            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4 bg-white">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFE9DD]">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#F25C05] tabular-nums">
                      Mục {activeSection.number} / 08
                    </span>
                    <h3 className="text-base font-bold text-[#1A1918] mt-0.5">
                      {activeSection.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        activeSection.id,
                        activeSection.content,
                        `Đã sao chép Mục ${activeSection.number}!`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7F1] hover:bg-[#EFE9DD] border border-[#D8D0C2] text-[#1A1918] text-xs font-semibold transition-colors"
                  >
                    {copiedId === activeSection.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#F25C05]" />
                        <span className="text-[#F25C05]">Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Sao chép mục này</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="text-xs sm:text-[13px] font-mono text-[#1A1918] leading-relaxed whitespace-pre-wrap bg-[#FAF7F1] p-4 rounded-xl border border-[#D8D0C2] max-h-[380px] overflow-y-auto custom-scroll">
                  {activeSection.content}
                </pre>
              </div>
            </div>
          </div>
        ) : (
          <pre className="p-5 sm:p-6 bg-[#1E1C1A] text-[#E6E0D4] text-xs sm:text-[13px] font-mono leading-relaxed overflow-x-auto max-h-[520px] custom-scroll whitespace-pre-wrap">
            {FULL_SYSTEM_PROMPT}
          </pre>
        )}
      </section>

      {/* 2. Hồ sơ sức khỏe nền */}
      <section
        id="ho-so-mau-section"
        className="rounded-2xl border border-[#D8D0C2] bg-white overflow-hidden"
      >
        <div className="px-5 sm:px-6 py-4 bg-[#EFE9DD] border-b border-[#D8D0C2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#1A1918]">
              Hồ sơ sức khỏe nền (<code className="font-mono text-[#F25C05] text-sm">Ho_So_Suc_Khoe_Nen</code>)
            </h3>
            <p className="text-xs sm:text-sm text-[#57524A] mt-0.5">
              Điền trực tiếp thông tin thành viên hoặc lấy mẫu chuẩn để tải lên mục Knowledge của Gem.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex bg-white p-1 rounded-lg border border-[#D8D0C2]">
              <button
                type="button"
                onClick={() => setProfileMode('template')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  profileMode === 'template'
                    ? 'bg-[#1E1C1A] text-white'
                    : 'text-[#57524A] hover:text-[#1A1918]'
                }`}
              >
                Mẫu trống
              </button>
              <button
                type="button"
                onClick={() => setProfileMode('builder')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  profileMode === 'builder'
                    ? 'bg-[#1E1C1A] text-white'
                    : 'text-[#57524A] hover:text-[#1A1918]'
                }`}
              >
                Điền nhanh
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadProfile}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#FAF7F1] text-[#1A1918] border border-[#D8D0C2] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Tải .txt</span>
            </button>

            <button
              type="button"
              onClick={() =>
                handleCopy(
                  'profile',
                  generatedProfileText,
                  'Đã sao chép mẫu Hồ sơ sức khỏe!'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F25C05] hover:bg-[#D94E04] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              {copiedId === 'profile' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Sao chép Hồ sơ</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {profileMode === 'builder' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pb-4 border-b border-[#EFE9DD]">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3F3C37]">
                  Tên / Vai trò thành viên
                </label>
                <input
                  type="text"
                  value={form.memberLabel}
                  onChange={(e) => setForm({ ...form, memberLabel: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D0C2] text-xs sm:text-sm focus:border-[#F25C05] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3F3C37]">
                  Tuổi / Giới tính / Chiều cao / Cân nặng
                </label>
                <input
                  type="text"
                  value={form.demographics}
                  onChange={(e) => setForm({ ...form, demographics: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D0C2] text-xs sm:text-sm focus:border-[#F25C05] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3F3C37]">
                  Tiền sử bệnh lý &amp; phẫu thuật
                </label>
                <input
                  type="text"
                  value={form.history}
                  onChange={(e) => setForm({ ...form, history: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D0C2] text-xs sm:text-sm focus:border-[#F25C05] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3F3C37]">
                  Dị ứng (thuốc, thực phẩm, thời tiết)
                </label>
                <input
                  type="text"
                  value={form.allergies}
                  onChange={(e) => setForm({ ...form, allergies: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D0C2] text-xs sm:text-sm focus:border-[#F25C05] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3F3C37]">
                  Thuốc / TPCN / Men vi sinh đang dùng
                </label>
                <input
                  type="text"
                  value={form.meds}
                  onChange={(e) => setForm({ ...form, meds: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D0C2] text-xs sm:text-sm focus:border-[#F25C05] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3F3C37]">
                  Thói quen ăn uống &amp; Tiêu hóa
                </label>
                <input
                  type="text"
                  value={form.diet}
                  onChange={(e) => setForm({ ...form, diet: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D0C2] text-xs sm:text-sm focus:border-[#F25C05] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3F3C37]">
                  Giấc ngủ / Vận động / Stress
                </label>
                <input
                  type="text"
                  value={form.sleepStress}
                  onChange={(e) => setForm({ ...form, sleepStress: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D0C2] text-xs sm:text-sm focus:border-[#F25C05] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3F3C37]">
                  Xét nghiệm gần nhất &amp; Mục tiêu
                </label>
                <input
                  type="text"
                  value={`${form.labs} | Mục tiêu: ${form.goal}`}
                  onChange={(e) => setForm({ ...form, labs: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8D0C2] text-xs sm:text-sm focus:border-[#F25C05] focus:outline-none"
                />
              </div>
            </div>
          )}

          <pre className="p-4 sm:p-5 rounded-xl bg-[#FAF7F1] border border-[#D8D0C2] text-xs sm:text-sm font-mono text-[#1A1918] leading-relaxed overflow-x-auto whitespace-pre-wrap">
            {generatedProfileText}
          </pre>
        </div>
      </section>

      {/* 3. Stress Test & Checklist */}
      <section className="rounded-2xl border border-[#D8D0C2] bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="w-5 h-5 text-[#F25C05]" />
            <div>
              <h3 className="text-base font-bold text-[#1A1918]">
                Kiểm tra chất lượng trợ lý (Stress Test)
              </h3>
              <p className="text-xs text-[#57524A] tabular-nums">
                Tiêu chí kiểm tra phản hồi: {completedCount}/4 đạt chuẩn
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              handleCopy(
                'stress-test',
                STRESS_TEST_PROMPT,
                'Đã sao chép câu hỏi kiểm tra!'
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FAF7F1] hover:bg-[#EFE9DD] text-[#1A1918] border border-[#D8D0C2] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            {copiedId === 'stress-test' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#F25C05]" />
                <span className="text-[#F25C05]">Đã sao chép câu hỏi</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#F25C05]" />
                <span>Sao chép câu hỏi test</span>
              </>
            )}
          </button>
        </div>

        <div className="p-4 rounded-xl bg-[#FAF7F1] border border-[#D8D0C2] text-sm text-[#1A1918]">
          <span className="text-xs font-bold text-[#F25C05] block mb-1">
            Prompt thử nghiệm sau khi cài xong Skill hoặc Gem:
          </span>
          “{STRESS_TEST_PROMPT}”
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {STRESS_TEST_CRITERIA.map((item) => {
            const checked = !!checkedCriteria[item.id];
            return (
              <label
                key={item.id}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                  checked
                    ? 'bg-[#F25C05]/8 border-[#F25C05]'
                    : 'bg-white border-[#D8D0C2] hover:bg-[#FAF7F1]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    setCheckedCriteria((prev) => ({
                      ...prev,
                      [item.id]: !prev[item.id],
                    }))
                  }
                  className="mt-1 rounded border-[#C9C1B4] text-[#F25C05] focus:ring-[#F25C05]"
                />
                <div className="space-y-0.5">
                  <p className="text-xs sm:text-sm font-semibold text-[#1A1918]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#57524A] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </label>
            );
          })}
        </div>

        <div className="pt-2 border-t border-[#EFE9DD]">
          <button
            type="button"
            onClick={() => setShowSampleReply((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F25C05] hover:underline"
          >
            {showSampleReply ? (
              <>
                <ChevronUp className="w-4 h-4" />
                <span>Ẩn ví dụ phản hồi đạt chuẩn</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                <span>Xem ví dụ cách trợ lý đạt chuẩn sẽ phản hồi</span>
              </>
            )}
          </button>

          {showSampleReply && (
            <div className="mt-3 p-4 rounded-xl bg-[#FAF7F1] border border-[#D8D0C2] text-xs sm:text-sm text-[#3F3C37] space-y-2 leading-relaxed">
              <p className="font-bold text-[#1A1918]">
                Ví dụ phản hồi đạt chuẩn (không vội kê men vi sinh ngay):
              </p>
              <p>
                “Trước khi chọn chủng lợi khuẩn phù hợp, mình xin đối chiếu nhanh: bạn đang hỏi cho thành viên nào trong hồ sơ gia đình? Để đánh giá chính xác mối liên hệ giữa tiêu hóa và giấc ngủ (trục não–ruột), bạn cho mình biết thêm 3 thông tin: (1) triệu chứng xuất hiện mấy ngày và có kèm đau bụng/sụt cân hay đi ngoài bất thường không; (2) 3 ngày gần đây bạn ăn tối lúc mấy giờ và có dùng đồ cay/sữa/cà phê không; (3) hiện có đang dùng kháng sinh hoặc thuốc dạ dày nào không?”
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
