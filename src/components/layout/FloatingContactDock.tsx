import React, { useEffect, useState } from 'react';
import { MessageCircle, MessagesSquare, PenLine } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface FloatingContactDockProps {
  onNavigateToForm: () => void;
}

/**
 * Thanh nổi kính sương Quiet-Luxury ở góc dưới màn hình khi khách cuộn qua khỏi Hero:
 * Lịch sự, tĩnh tại (không rung nháy spam), giúp khách Việt Nam chạm mở nhanh Zalo / Messenger / Form.
 */
export const FloatingContactDock: React.FC<FloatingContactDockProps> = ({ onNavigateToForm }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const zaloChannel = SITE_CONFIG.contactChannels.find((c) => c.id === 'zalo' && c.isConfigured);
  const messengerChannel = SITE_CONFIG.contactChannels.find(
    (c) => c.id === 'messenger' && c.isConfigured,
  );

  return (
    <aside
      aria-label="Thanh liên hệ nhanh với Trạm"
      className="fixed right-4 bottom-4 z-30 sm:right-6 sm:bottom-6"
    >
      <div className="luxury-pill-glass flex items-center gap-1.5 rounded-full p-1.5">
        {zaloChannel && zaloChannel.href ? (
          <a
            href={zaloChannel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-[#16324F] transition-colors hover:bg-[#DCEEFF]/75"
          >
            <MessagesSquare className="h-3.5 w-3.5 text-[#1F4E79]" aria-hidden="true" />
            <span>Zalo</span>
          </a>
        ) : null}

        {messengerChannel && messengerChannel.href ? (
          <a
            href={messengerChannel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-[#16324F] transition-colors hover:bg-[#DCEEFF]/75"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#1F4E79]" aria-hidden="true" />
            <span className="hidden sm:inline">Messenger</span>
            <span className="sm:hidden">Chat</span>
          </a>
        ) : null}

        <button
          type="button"
          onClick={onNavigateToForm}
          className="btn-tactile-primary cursor-pointer inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
        >
          <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Nhắn Trạm</span>
        </button>
      </div>
    </aside>
  );
};
