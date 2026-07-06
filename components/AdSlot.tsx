'use client';

interface AdSlotProps {
  slotId: string;
  size?: 'banner' | 'inline' | 'sidebar';
  className?: string;
}

/**
 * AdSlot — 預留廣告位置元件
 * 
 * 使用方式：
 *   <AdSlot slotId="home-hero-bottom" size="banner" />
 *   <AdSlot slotId="result-mid" size="inline" />
 *   <AdSlot slotId="sidebar-cards" size="sidebar" />
 * 
 * 接入廣告時，只需在此元件中替換內容為 Google AdSense / 其他廣告 SDK 的 script。
 */
export default function AdSlot({ slotId, size = 'inline', className = '' }: AdSlotProps) {
  const sizeClasses: Record<string, string> = {
    banner: 'w-full min-h-[90px] max-h-[100px]',
    inline: 'w-full min-h-[100px] max-h-[280px]',
    sidebar: 'w-full min-h-[250px] max-h-[300px]',
  };

  return (
    <div
      id={`ad-slot-${slotId}`}
      data-ad-slot={slotId}
      className={`
        ${sizeClasses[size]}
        rounded-2xl border border-dashed border-white/[0.04] 
        bg-gradient-to-br from-white/[0.015] to-transparent
        flex items-center justify-center
        overflow-hidden
        transition-all duration-300
        ${className}
      `}
      aria-hidden="true"
    >
      {/* 
        廣告接入說明：
        將此區塊的內容替換為您的廣告代碼，例如：
        <ins className="adsbygoogle" data-ad-client="ca-pub-XXXX" data-ad-slot={slotId} />
        <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
      */}
      <span className="text-[10px] tracking-widest text-white/[0.06] font-serif select-none">
        AD
      </span>
    </div>
  );
}
