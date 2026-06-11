import React, { useState } from 'react';
import { X, Megaphone } from 'lucide-react';

const AnnouncementsTicker = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const announcements = [
    "🎉 Admission Open for Academic Year 2026-27! Get 15% Early Bird Discount on Registrations.",
    "✨ Join us for our Open House and School Tour this Saturday from 10:00 AM to 2:00 PM!",
    "🐝 Summer Camp registrations are now live! Limited slots available for active learning.",
    "🏆 HoneyKidz rated as the #1 International Preschool for Early Childhood Care & Education."
  ];

  return (
    <div className="relative bg-[#FFC107] text-slate-900 py-2 px-4 overflow-hidden border-b border-[#E0A800] font-semibold text-sm md:text-base z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 z-10 bg-[#FFC107] pr-2 shrink-0 font-bold uppercase tracking-wider text-xs md:text-sm">
          <Megaphone className="w-4 h-4 text-[#C51162] animate-bounce" />
          <span>News:</span>
        </div>
        
        <div className="relative flex overflow-x-hidden w-full select-none">
          <div className="animate-[marquee_30s_linear_infinite] whitespace-nowrap flex gap-12 hover:[animation-play-state:paused] cursor-pointer">
            {announcements.map((text, idx) => (
              <span key={idx} className="flex items-center gap-2">
                {text}
              </span>
            ))}
          </div>

          {/* Duplicate to create a seamless infinite scroll */}
          <div className="absolute top-0 animate-[marquee_30s_linear_infinite] whitespace-nowrap flex gap-12 hover:[animation-play-state:paused] cursor-pointer" style={{ animationDelay: '-15s' }}>
            {announcements.map((text, idx) => (
              <span key={`dup-${idx}`} className="flex items-center gap-2">
                {text}
              </span>
            ))}
          </div>
        </div>

        <button 
          onClick={() => setIsVisible(false)}
          className="z-10 bg-[#FFC107] pl-2 shrink-0 hover:text-[#C51162] transition-colors"
          aria-label="Close Announcement Ticker"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
};

export default AnnouncementsTicker;
