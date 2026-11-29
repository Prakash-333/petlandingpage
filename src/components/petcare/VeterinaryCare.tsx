'use client';
import React from 'react';
import Image from 'next/image';
import { 
  Check, 
  ArrowRight, 
  UserCheck, 
  Building2, 
  FlaskConical, 
  Network 
} from 'lucide-react';

interface VeterinaryCareProps {
  onOpenDemo?: () => void;
}

export default function VeterinaryCare({ onOpenDemo }: VeterinaryCareProps) {
  const checkmarks = [
    'AI-assisted patient triage & messaging',
    'Automated post-visit follow-ups and care plans',
    'Unified digital health records across teams',
    'Smart calendar coordination to reduce no-shows',
  ];

  const ecosystemAudience = [
    {
      title: 'Pet Owners',
      desc: 'AI-guided daily wellness and proactive health tracking',
      icon: UserCheck,
      color: 'bg-[#FAF4F0] text-[#D99A78] border border-[#D99A78]/60 shadow-xs',
    },
    {
      title: 'Veterinary Clinics',
      desc: 'Automated front-desk triage and streamlined clinical workflows',
      icon: Building2,
      color: 'bg-[#EDF3EB] text-[#173F35] border border-[#A8B9A1]/60 shadow-xs',
    },
    {
      title: 'Labs & Diagnostics',
      desc: 'Instant digital test results synced to patient files with AI summaries',
      icon: FlaskConical,
      color: 'bg-[#FAF4F0] text-[#D99A78] border border-[#D99A78]/60 shadow-xs',
    },
    {
      title: 'Pet Care Networks',
      desc: 'Connected multi-clinic data and seamless care collaboration',
      icon: Network,
      color: 'bg-[#EDF3EB] text-[#173F35] border border-[#A8B9A1]/60 shadow-xs',
    },
  ];

  return (
    <section id="veterinary" className="pt-8 sm:pt-10 lg:pt-12 pb-8 sm:pb-10 lg:pb-12 bg-[#F6F2E9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 3-Column Grid stretched to equal full height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Description & Value Props */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-5">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#D99A78] uppercase block mb-1">
                AI FOR VETERINARY PRACTICES
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#173F35] leading-tight">
                AI-Powered Clinic Operations & Better Care
              </h2>

              <p className="text-sm sm:text-base text-[#343B37] leading-relaxed mt-3">
                Equip your practice with AI triage, automated patient follow-ups, and unified digital records — eliminating administrative burden so your team can focus on patients.
              </p>

              {/* Checkmarks with Solid Forest Green Ticks */}
              <div className="space-y-3 pt-3">
                {checkmarks.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#173F35] text-[#D99A78] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-sm font-medium text-[#343B37] leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#173F35] hover:text-[#D99A78] transition-colors group"
              >
                For Veterinary Clinics
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Center Column: Veterinarian & Dog Photo */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-[#E2DDD4] w-full h-full min-h-[350px] flex-1 bg-white group">
              <Image
                src="/petcare/vet-exam-4k.jpg"
                alt="Female veterinarian in royal blue scrubs smiling and examining golden retriever dog"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
          </div>

          {/* Right Column: Built for the entire pet care ecosystem */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="bg-white border-2 border-[#E2DDD4] rounded-3xl p-6 sm:p-7 shadow-xs h-full flex flex-col justify-between">
              
              {/* Card Main Heading */}
              <div className="mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-[#173F35] leading-snug">
                  Built for the entire<br />
                  pet care ecosystem.
                </h3>
              </div>

              {/* Ecosystem Rows */}
              <div className="flex-1 flex flex-col justify-between gap-4 py-1">
                {ecosystemAudience.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-center gap-3.5 group">
                      {/* Rich App Icon Badge */}
                      <div className={`w-10 h-10 rounded-2xl ${item.color} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 shadow-xs`}>
                        <Icon className="w-5 h-5 stroke-[2.2]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        {/* Heading */}
                        <div className="text-sm sm:text-base font-bold text-[#173F35] leading-snug">
                          {item.title}
                        </div>
                        {/* Subheading */}
                        <div className="text-xs sm:text-sm text-[#343B37]/80 leading-snug mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
