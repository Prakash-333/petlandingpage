'use client';
import React from 'react';
import Image from 'next/image';
import { 
  HeartPulse, 
  Clock, 
  PawPrint
} from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      value: '70%',
      label: 'Earlier detection',
      subtext: 'of health anomalies with predictive AI insights',
      icon: HeartPulse,
      color: 'bg-[#EDF3EB] text-[#173F35] border border-[#A8B9A1]/60 shadow-xs',
    },
    {
      value: '50%',
      label: 'Less admin burden',
      subtext: 'reduction in paperwork through smart automation',
      icon: Clock,
      color: 'bg-[#FAF4F0] text-[#D99A78] border border-[#D99A78]/60 shadow-xs',
    },
    {
      value: '+90%',
      label: 'Higher adherence',
      subtext: 'owner compliance with digital care & wellness tools',
      icon: PawPrint,
      color: 'bg-[#EDF3EB] text-[#173F35] border border-[#A8B9A1]/60 shadow-xs',
    },
  ];

  return (
    <section className="py-3 sm:py-4 lg:py-5 bg-[#F6F2E9] border-t border-b border-[#E2DDD4] relative overflow-hidden">
      {/* Soft atmospheric ambient glow */}
      <div className="absolute -top-24 left-1/4 w-[480px] h-[480px] bg-[#A8B9A1]/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute -bottom-24 right-1/4 w-[500px] h-[500px] bg-[#D99A78]/15 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          
          {/* Left Title Area */}
          <div className="lg:col-span-3 space-y-1.5">
            <span className="text-xs font-bold tracking-wider text-[#D99A78] uppercase block">
              MEASURABLE AI IMPACT
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#173F35] leading-tight">
              Better connected care.<br />
              Real AI outcomes.
            </h2>
            <p className="text-xs sm:text-sm text-[#343B37] leading-relaxed">
              By placing intelligent technology at the core, GreenLane Pet delivers measurable improvements for pets, owners, and clinics.
            </p>
          </div>

          {/* Center: 3 Stats */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4 sm:divide-x sm:divide-[#E2DDD4]">
            {stats.map((st, idx) => {
              const Icon = st.icon;
              return (
                <div 
                  key={st.label} 
                  className={`space-y-1.5 ${idx !== 0 ? 'sm:pl-4' : ''}`}
                >
                  {/* Rich App Icon Badge */}
                  <div className={`w-8 h-8 rounded-xl ${st.color} flex items-center justify-center`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  
                  <span className="text-xs font-semibold text-[#343B37] block">
                    {st.label}
                  </span>
                  
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#173F35] leading-tight">
                    {st.value}
                  </div>
                  
                  <p className="text-[11px] text-[#343B37]/80 leading-snug">
                    {st.subtext}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right: Golden Retriever Puppy & Kitten - Full Height in Box (Top & Bottom) */}
          <div className="lg:col-span-4 relative self-stretch flex items-center justify-center lg:justify-end -my-3 sm:-my-4 lg:-my-5">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[440px] h-full min-h-[190px] sm:min-h-[210px] lg:min-h-[230px] flex items-center justify-center select-none">
              <Image
                src="/petcare/pets-stats-violet-full.png"
                alt="Adorable golden retriever puppy and British Shorthair kitten"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-contain object-center scale-110 sm:scale-115 lg:scale-120 hover:scale-125 transition-transform duration-500 select-none"
                priority
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
