import React from 'react';
import { MailOpen, Calendar } from 'lucide-react';
import { InvitationData } from '../types/invitation';
import { ThemeConfig } from '../themes';
import { FloralDecor } from './FloralDecor';

interface CoverSectionProps {
  data: InvitationData;
  guestName: string;
  isOpen: boolean;
  themeConfig: ThemeConfig;
  onOpenInvitation: () => void;
}

export const CoverSection: React.FC<CoverSectionProps> = ({
  data,
  guestName,
  isOpen,
  themeConfig,
  onOpenInvitation,
}) => {
  return (
    <section
      id="cover"
      className={`fixed inset-0 z-50 flex items-center justify-center min-h-screen bg-stone-900 text-stone-100 transition-all duration-1000 ease-in-out ${
        isOpen
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Background Image with Dynamic Theme Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={data.gallery?.[0] || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80'}
          alt="Wedding Background"
          className="w-full h-full object-cover object-center filter brightness-[0.4] scale-105 transition-transform duration-1000"
        />
        <div className={`absolute inset-0 ${themeConfig.coverOverlay} backdrop-blur-[2px]`} />
      </div>

      {/* Decorative Ornaments */}
      {themeConfig.id === 'floral' ? (
        <>
          <div className="absolute top-4 inset-x-0 flex justify-center pointer-events-none">
            <FloralDecor position="top" className="scale-125 opacity-90" />
          </div>
          <div className="absolute bottom-4 inset-x-0 flex justify-center pointer-events-none">
            <FloralDecor position="bottom" className="scale-125 opacity-90" />
          </div>
        </>
      ) : themeConfig.id === 'dark-luxury' ? (
        <>
          <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-gold-400/50 pointer-events-none rounded-tl-xl" />
          <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-gold-400/50 pointer-events-none rounded-br-xl" />
        </>
      ) : themeConfig.id === 'royal-vintage' ? (
        <>
          {/* Vintage Curtain & Chandelier Ambience Header */}
          <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#2a040b] via-[#460913]/90 to-transparent pointer-events-none flex justify-center">
            <div className="w-48 h-28 border-b-2 border-x-2 border-[#b88e63]/40 rounded-b-[4rem] opacity-75 mt-0 flex items-center justify-center">
              <span className="text-[#e8cca8] text-2xl filter drop-shadow">❦</span>
            </div>
          </div>
          <div className="absolute inset-4 border-2 border-[#b88e63]/30 pointer-events-none rounded-3xl" />
          <div className="absolute inset-6 border border-[#b88e63]/20 pointer-events-none rounded-2xl" />
        </>
      ) : themeConfig.id === 'batik-modern' ? (
        <>
          <div className="absolute top-4 left-6 w-12 h-12 border-2 border-[#c49a46]/50 pointer-events-none rounded-xl">
            <span className="text-[#d4a853] text-2xl">\u0031\u0032\u003a\u0030\u0030</span>
          </div>
          <div className="absolute bottom-4 left-6 w-12 h-12 border-2 border-[#c49a46]/50 pointer-events-none rounded-xl">
            <span className="text-[#d4a853] text-2xl">\u0031\u0032\u003a\u0030\u0030</span>
          </div>
        </>
      ) : themeConfig.id === 'tropical-garden' ? (
        <>
          <div className="absolute top-4 left-6 w-12 h-12 rounded-full bg-[#26de81]/50 pointer-events-none flex items-center justify-center">
            <span className="text-[#26de81] text-2xl">\u0030\u003a\u0030\u0030</span>
          </div>
          <div className="absolute bottom-4 left-6 w-12 h-12 rounded-full bg-[#26de81]/50 pointer-events-none flex items-center justify-center">
            <span className="text-[#26de81] text-2xl">\u0030\u003a\u0030\u0030</span>
          </div>
        </>
      ) : themeConfig.id === 'art-deco' ? (
        <>
          <div className="absolute top-4 left-6 w-16 h-16 border-t-2 border-l-2 border-[#b0c4de]/50 pointer-events-none rounded-tl-xl">
            <span className="text-[#b0c4de] text-2xl">\u0030\u0026\u0030</span>
          </div>
          <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-[#b0c4de]/50 pointer-events-none rounded-br-xl">
            <span className="text-[#b0cde] text-2xl">\u0030\u0026\u0030</span>
          </div>
        </>
      ) : (
        <>
          <div className="absolute top-8 left-8 right-8 bottom-8 border border-white/20 pointer-events-none rounded-3xl" />
        </>
      )}

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-lg px-6 py-10 mx-auto text-center flex flex-col items-center justify-between min-h-screen max-h-[860px]">
        {/* Top Header */}
        <div className="pt-8 space-y-2 animate-fade-in">
          <p className="tracking-[0.35em] uppercase text-xs sm:text-sm text-stone-200 font-medium">
            The Wedding Of
          </p>
          <div className={`w-12 h-[1px] mx-auto my-2 ${themeConfig.dividerColor}`} />
        </div>

        {/* Couple Names */}
        <div className="space-y-4 my-auto py-6">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-wide text-white drop-shadow-md">
            <span>{data.groom.nickName}</span>
            <span className="font-script text-4xl sm:text-6xl block my-1 text-gold-300">
              &
            </span>
            <span>{data.bride.nickName}</span>
          </h1>

          <div className="flex items-center justify-center gap-2 text-stone-200 text-xs sm:text-sm font-light tracking-widest pt-2">
            <Calendar className="w-4 h-4 text-gold-300" />
            <span>{data.events.akad.dateFormatted}</span>
          </div>
        </div>

        {/* Guest Greeting & CTA Button */}
        <div className="w-full pb-10 space-y-5">
          <div className={`rounded-2xl p-4 sm:p-5 ${themeConfig.coverGreetingBox}`}>
            <p className="text-[11px] uppercase tracking-widest opacity-70 mb-1">
              Kepada Yth. Bapak/Ibu/Saudara/i:
            </p>
            <h2 className="text-lg sm:text-xl font-bold tracking-wide break-words">
              {guestName}
            </h2>
            <p className="text-[11px] opacity-60 italic mt-1">
              *Mohon maaf bila ada kesalahan penulisan nama/gelar
            </p>
          </div>

          <button
            onClick={onOpenInvitation}
            className={`w-full sm:w-auto px-8 py-3.5 text-sm sm:text-base font-semibold rounded-full shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 mx-auto cursor-pointer ${themeConfig.coverButton}`}
          >
            <MailOpen className="w-4 h-4 stroke-[2.2]" />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>
    </section>
  );
};
