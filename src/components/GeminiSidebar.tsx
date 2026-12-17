import React from 'react';
import {
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  SquarePen,
  LayoutGrid,
  Image as ImageIcon,
  Clock,
  BookOpen,
  Settings,
  Gem,
  HelpCircle,
  User,
  CreditCard,
  Sparkles,
  Sun,
  Code2,
  Plus,
} from 'lucide-react';

export type MainTab = 'skills' | 'gems' | 'prompt';

interface GeminiSidebarProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  settingsOpen: boolean;
  onToggleSettings: () => void;
  onCloseSettings: () => void;
  highlightedHotspot: string | null;
  onTriggerHint: (msg: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export const GeminiSidebar: React.FC<GeminiSidebarProps> = ({
  activeTab,
  onSelectTab,
  settingsOpen,
  onToggleSettings,
  onCloseSettings,
  highlightedHotspot,
  onTriggerHint,
  collapsed,
  onToggleCollapse,
}) => {
  return (
    <aside
      className={`${
        collapsed ? 'md:w-[68px]' : 'md:w-64 lg:w-[272px]'
      } w-full bg-[#EFE9DD] border-b md:border-b-0 md:border-r border-[#D8D0C2] flex flex-col justify-between shrink-0 relative transition-[width] duration-200`}
    >
      <div className="p-3 sm:p-4 space-y-4">
        {/* Top Wordmark Row */}
        <div className="flex items-center justify-between px-1">
          {!collapsed && (
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-display text-xl font-bold uppercase tracking-wide text-[#1A1918] whitespace-nowrap">
                Gemini
              </span>
              <span className="text-[11px] font-medium text-[#57524A] whitespace-nowrap">
                · Mô phỏng
              </span>
            </div>
          )}
          <div className="flex items-center gap-1 text-[#57524A] ml-auto">
            {!collapsed && (
              <button
                type="button"
                onClick={() =>
                  onTriggerHint('Thanh tìm kiếm đoạn chat trong Gemini thực tế.')
                }
                className="p-2 rounded-lg hover:bg-[#E4DCCD] transition-colors"
                title="Tìm kiếm trong Gemini"
                aria-label="Tìm kiếm trong Gemini"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onToggleCollapse}
              className="p-2 rounded-lg hover:bg-[#E4DCCD] transition-colors hidden md:inline-flex"
              title={collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
              aria-label={collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-1 md:pb-0 text-[13px] font-medium text-[#3F3C37]">
          <button
            type="button"
            onClick={() => {
              onSelectTab('skills');
              onTriggerHint('Gõ @bacsygiadinh trong New chat để gọi nhanh Skill y khoa.');
            }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#E4DCCD] transition-colors whitespace-nowrap shrink-0 text-left"
            title="New chat"
          >
            <SquarePen className="w-4 h-4 text-[#57524A] shrink-0" />
            {!collapsed && <span>New chat</span>}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('skills')}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 text-left ${
              activeTab === 'skills'
                ? 'bg-[#1E1C1A] text-white font-semibold'
                : 'hover:bg-[#E4DCCD] text-[#3F3C37]'
            }`}
            title="Skills & Library"
          >
            <LayoutGrid className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Skills &amp; Library</span>}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('gems')}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 text-left ${
              activeTab === 'gems'
                ? 'bg-[#1E1C1A] text-white font-semibold'
                : 'hover:bg-[#E4DCCD] text-[#3F3C37]'
            }`}
            title="Gem Manager"
          >
            <Gem className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Gem Manager</span>}
          </button>

          <button
            type="button"
            onClick={() =>
              onTriggerHint('Mục Images hiển thị các hình ảnh bạn đã tạo trong Gemini.')
            }
            className="hidden md:flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#E4DCCD] transition-colors whitespace-nowrap shrink-0 text-left"
            title="Images"
          >
            <ImageIcon className="w-4 h-4 text-[#57524A] shrink-0" />
            {!collapsed && <span>Images</span>}
          </button>

          <button
            type="button"
            onClick={() =>
              onTriggerHint('Mục Scheduled lưu các tác vụ nhắc lịch định kỳ.')
            }
            className="hidden md:flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#E4DCCD] transition-colors whitespace-nowrap shrink-0 text-left"
            title="Scheduled"
          >
            <Clock className="w-4 h-4 text-[#57524A] shrink-0" />
            {!collapsed && <span>Scheduled</span>}
          </button>
        </nav>

        {/* Notebooks Section */}
        {!collapsed && (
          <div className="hidden md:block pt-3 border-t border-[#D8D0C2]">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#6E675C] mb-1.5">
              Notebooks
            </p>
            <div className="space-y-0.5 text-[13px] text-[#3F3C37]">
              <button
                type="button"
                onClick={() => onSelectTab('prompt')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg hover:bg-[#E4DCCD] transition-colors text-left"
              >
                <Plus className="w-3.5 h-3.5 text-[#6E675C] shrink-0" />
                <span className="truncate">New notebook</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('prompt')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg hover:bg-[#E4DCCD] transition-colors text-left"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#6E675C] shrink-0" />
                <span className="truncate">Hồ sơ Y khoa Gia đình</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('prompt')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg hover:bg-[#E4DCCD] transition-colors text-left"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#6E675C] shrink-0" />
                <span className="truncate">Dược Liệu Việt Nam</span>
              </button>
            </div>
          </div>
        )}

        {/* Recent Chats */}
        {!collapsed && (
          <div className="hidden md:block pt-3 border-t border-[#D8D0C2]">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#6E675C] mb-1.5">
              Gần đây
            </p>
            <div className="space-y-0.5 text-[13px] text-[#3F3C37]">
              <button
                type="button"
                onClick={() => onSelectTab('prompt')}
                className="w-full text-left px-3 py-1.5 rounded-lg bg-[#E4DCCD] text-[#1A1918] font-medium truncate"
              >
                Xây dựng Trợ lý Y khoa
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('prompt')}
                className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#E4DCCD]/60 truncate transition-colors"
              >
                Tư vấn lợi khuẩn tiêu hóa
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('prompt')}
                className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#E4DCCD]/60 truncate transition-colors"
              >
                Đọc chỉ số xét nghiệm máu
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom User + Settings Gear */}
      <div className="p-3 border-t border-[#D8D0C2] flex items-center justify-between relative bg-[#EFE9DD]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-[#F25C05] text-white text-xs font-bold flex items-center justify-center shrink-0">
            GĐ
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#1A1918] truncate">
                Tài khoản Gia đình
              </p>
              <p className="text-[11px] text-[#57524A]">Gemini Plus</p>
            </div>
          )}
        </div>

        <button
          id="hotspot-settings-btn"
          type="button"
          onClick={onToggleSettings}
          title="Mở cài đặt (Settings)"
          aria-label="Mở cài đặt (Settings)"
          aria-expanded={settingsOpen}
          className={`p-2 rounded-lg text-[#3F3C37] hover:bg-[#E4DCCD] hover:text-[#1A1918] transition-colors shrink-0 ${
            highlightedHotspot === 'hotspot-settings-btn'
              ? 'pulse-hotspot bg-[#F25C05]/10 text-[#F25C05]'
              : ''
          }`}
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* Settings Popup Menu */}
        {settingsOpen && (
          <div
            role="menu"
            aria-label="Menu Settings của Gemini"
            className="absolute bottom-14 left-3 md:left-16 lg:left-48 w-64 bg-[#FAF7F1] rounded-xl border border-[#1E1C1A]/25 shadow-xl py-2 z-50 text-[13px]"
          >
            <div className="px-4 py-1 text-[11px] font-semibold text-[#6E675C]">
              Tài khoản
            </div>
            <button
              type="button"
              onClick={() => {
                onCloseSettings();
                onTriggerHint('Kiểm tra giới hạn lượt sử dụng trong gói Gemini của bạn.');
              }}
              className="w-full px-4 py-1.5 flex items-center gap-3 text-[#3F3C37] hover:bg-[#EFE9DD] text-left"
            >
              <Clock className="w-4 h-4 text-[#6E675C]" />
              <span>Usage limits</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onCloseSettings();
                onTriggerHint('Quản lý gói đăng ký Google One / Gemini.');
              }}
              className="w-full px-4 py-1.5 flex items-center gap-3 text-[#3F3C37] hover:bg-[#EFE9DD] text-left"
            >
              <CreditCard className="w-4 h-4 text-[#6E675C]" />
              <span>Manage subscription</span>
            </button>

            <div className="my-1.5 border-t border-[#DFD7C8]" />
            <div className="px-4 py-1 text-[11px] font-semibold text-[#6E675C]">
              Tùy chọn
            </div>
            <button
              type="button"
              onClick={() => {
                onCloseSettings();
                onTriggerHint('Ghi nhớ ngữ cảnh cá nhân giữa các cuộc trò chuyện.');
              }}
              className="w-full px-4 py-1.5 flex items-center gap-3 text-[#3F3C37] hover:bg-[#EFE9DD] text-left"
            >
              <Sparkles className="w-4 h-4 text-[#6E675C]" />
              <span>Personal Intelligence</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onCloseSettings();
                onTriggerHint('Tùy chỉnh ảnh đại diện tài khoản.');
              }}
              className="w-full px-4 py-1.5 flex items-center gap-3 text-[#3F3C37] hover:bg-[#EFE9DD] text-left"
            >
              <User className="w-4 h-4 text-[#6E675C]" />
              <span>Avatar</span>
            </button>

            {/* Highlighted Gems Entry */}
            <button
              id="hotspot-gems-item"
              type="button"
              onClick={() => {
                onSelectTab('gems');
                onCloseSettings();
              }}
              className={`w-full px-4 py-2 flex items-center justify-between text-[#F25C05] bg-[#F25C05]/10 hover:bg-[#F25C05]/15 font-semibold border-y border-[#F25C05]/30 transition-colors ${
                highlightedHotspot === 'hotspot-gems-item' ? 'pulse-hotspot' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <Gem className="w-4 h-4 text-[#F25C05]" />
                <span>Gems</span>
              </div>
              <span className="text-xs font-semibold text-[#F25C05]">Mở →</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onCloseSettings();
                onTriggerHint('Chọn giao diện Sáng / Tối cho Gemini.');
              }}
              className="w-full px-4 py-1.5 flex items-center gap-3 text-[#3F3C37] hover:bg-[#EFE9DD] text-left"
            >
              <Sun className="w-4 h-4 text-[#6E675C]" />
              <span>Theme</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onCloseSettings();
                onTriggerHint('Bật Developer Mode nếu bạn cần tích hợp nâng cao.');
              }}
              className="w-full px-4 py-1.5 flex items-center gap-3 text-[#3F3C37] hover:bg-[#EFE9DD] text-left"
            >
              <Code2 className="w-4 h-4 text-[#6E675C]" />
              <span>Developer Mode</span>
            </button>

            <div className="my-1.5 border-t border-[#DFD7C8]" />
            <button
              type="button"
              onClick={() => {
                onCloseSettings();
                onSelectTab('prompt');
              }}
              className="w-full px-4 py-1.5 flex items-center gap-3 text-[#57524A] text-xs hover:bg-[#EFE9DD] text-left"
            >
              <HelpCircle className="w-4 h-4 text-[#6E675C]" />
              <span>Xem System Prompt &amp; Hồ sơ mẫu</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
