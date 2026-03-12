import React from 'react';

const changes = [
  {
    version: 'v0.9.5',
    date: '2026-03-12',
    items: [
      { type: 'FEAT', text: 'Introduced the new Desloppify Score dashboard with vintage aesthetics.' },
      { type: 'REFACTOR', text: 'Migrated to Vite for faster HMR and optimized builds.' },
      { type: 'CHORE', text: 'Removed deprecated Token page.' }
    ]
  },
  {
    version: 'v0.9.4',
    date: '2026-02-28',
    items: [
      { type: 'FEAT', text: 'Added RoughJS integration for sketchy UI elements.' },
      { type: 'FIX', text: 'Resolved layout shift issues on mobile devices.' },
      { type: 'CHORE', text: 'Updated dependencies and cleaned up unused assets.' }
    ]
  },
  {
    version: 'v0.9.0',
    date: '2026-01-15',
    items: [
      { type: 'FEAT', text: 'Initial release of the Desloppify static site.' },
      { type: 'FEAT', text: 'Implemented basic routing and layout structure.' }
    ]
  }
];

const getTypeColor = (type: string) => {
  switch (type) {
    case 'FEAT': return 'text-[#7a8f4e]'; // Olive green
    case 'FIX': return 'text-[#b86b56]'; // Reddish
    case 'REFACTOR': return 'text-[#8a8173]'; // Grayish brown
    default: return 'text-[#5c5446]';
  }
};

export function Changelog() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-[#f4f0e6] p-2 border-[3px] border-[#d1c7b7] rounded-sm shadow-sm">
        <div className="border border-[#d1c7b7] p-6 sm:p-10 bg-[#eee9dc]">
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#332f29] tracking-widest mb-4">
              CHANGELOG
            </h1>
            <div className="flex items-center justify-center w-full max-w-[240px] mx-auto">
              <div className="flex-1 h-px bg-[#a39887]"></div>
              <div className="w-2.5 h-2.5 rotate-45 bg-[#8a8173] mx-2"></div>
              <div className="flex-1 h-px bg-[#a39887]"></div>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-12">
            {changes.map((release, idx) => (
              <div key={idx} className="relative">
                {/* Timeline connector line (desktop only) */}
                {idx !== changes.length - 1 && (
                  <div className="absolute left-[5.5rem] sm:left-[7.5rem] top-12 bottom-[-3rem] w-px bg-[#d1c7b7] hidden sm:block"></div>
                )}
                
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                  {/* Version & Date */}
                  <div className="sm:w-32 shrink-0 pt-1">
                    <div className="text-2xl font-serif font-bold text-[#332f29]">{release.version}</div>
                    <div className="text-sm font-mono text-[#8a8173]">{release.date}</div>
                  </div>
                  
                  {/* Changes List */}
                  <div className="flex-1 space-y-3">
                    {release.items.map((item, i) => (
                      <div key={i} className="flex gap-3 items-start">
                        <span className={`font-mono text-xs font-bold mt-1.5 shrink-0 w-20 ${getTypeColor(item.type)}`}>
                          [{item.type}]
                        </span>
                        <span className="text-[#332f29] font-serif text-lg leading-snug">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
