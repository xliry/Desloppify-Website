import React from 'react';

interface MetricRowProps {
  label: string;
  score1: string;
  score2: string;
  score2Color?: string;
  description: string;
}

const MetricRow: React.FC<MetricRowProps> = ({ 
  label, 
  score1, 
  score2, 
  score2Color = 'text-[#b86b56]', // Default reddish color for strict/bad scores
  description
}) => (
  <div className="flex justify-between items-center py-1.5 font-mono text-sm sm:text-base group relative">
    <span className="text-[#332f29] border-b border-dotted border-[#8a8173] cursor-help">
      {label}
    </span>
    
    {/* Vintage Tooltip */}
    <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-64 p-3 bg-[#fdfbf7] border border-[#a39887] shadow-[2px_2px_0px_rgba(163,152,135,0.5)] z-50 rounded-sm pointer-events-none">
      <div className="font-serif font-bold text-[#332f29] mb-1 text-sm border-b border-[#d1c7b7] pb-1">{label}</div>
      <div className="text-xs text-[#5c5446] font-sans leading-relaxed mt-1">
        {description}
      </div>
    </div>

    <div className="flex gap-4 sm:gap-6">
      <span className="text-[#7a8f4e] w-12 text-right">{score1}</span>
      <span className={`${score2Color} w-12 text-right`}>{score2}</span>
    </div>
  </div>
);

export function Score() {
  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      {/* Outer double border container */}
      <div className="bg-[#f4f0e6] p-2 border-[3px] border-[#d1c7b7] rounded-sm shadow-sm">
        <div className="border border-[#d1c7b7] p-4 sm:p-6 flex flex-col lg:flex-row gap-6">
          
          {/* Left Panel */}
          <div className="flex-1 border border-[#d1c7b7] rounded-sm p-6 flex flex-col items-center justify-center bg-[#eee9dc]">
            <div className="text-[#8a8173] font-mono text-sm mb-2">v0.9.5</div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#332f29] tracking-widest mb-2 text-center">
              DESLOPPIFY SCORE
            </h2>
            
            {/* Divider with diamond */}
            <div className="flex items-center w-full max-w-[240px] mb-4">
              <div className="flex-1 h-px bg-[#a39887]"></div>
              <div className="w-2.5 h-2.5 rotate-45 bg-[#8a8173] mx-2"></div>
              <div className="flex-1 h-px bg-[#a39887]"></div>
            </div>
            
            <div className="text-7xl sm:text-8xl font-serif font-bold text-[#7a8f4e] leading-none mb-2">
              69.4
            </div>
            <div className="text-xl sm:text-2xl font-serif text-[#8a8173] mb-6">
              strict <span className="text-[#b86b56] font-bold">62.5</span>
            </div>
            
            <div className="border border-[#b5a895] rounded px-3 py-1 font-mono text-sm text-[#5c5446] bg-[#e6e0d1]">
              xliry/bosphorusIre
            </div>
          </div>

          {/* Middle Divider (Desktop) */}
          <div className="hidden lg:flex flex-col items-center justify-center px-1">
            <div className="w-px h-full bg-[#d1c7b7] relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[#8a8173]"></div>
            </div>
          </div>

          {/* Middle Panel */}
          <div className="flex-[1.2] border border-[#d1c7b7] rounded-sm p-4 sm:p-6 bg-[#eee9dc]">
            <div className="flex flex-col gap-1.5">
              <MetricRow label="File health" score1="96.6%" score2="96.6%" score2Color="text-[#b5a895]" description="Overall structural integrity, readability, and maintainability of files." />
              <MetricRow label="AI generated debt" score1="42%" score2="42%" description="Amount of unrefactored, AI-generated code requiring human review." />
              <MetricRow label="API coherence" score1="68%" score2="68%" description="Consistency of internal and external API boundaries, naming, and data structures." />
              <MetricRow label="Abstraction fit" score1="72%" score2="72%" description="How well abstractions fit the problem; presence of over-engineering." />
              <MetricRow label="Auth consistency" score1="70%" score2="70%" description="Uniform use of authentication and authorization patterns across the application." />
              <MetricRow label="Code quality" score1="88.6%" score2="88.6%" score2Color="text-[#b5a895]" description="General adherence to clean code principles and code comprehensibility." />
              <MetricRow label="Contracts" score1="72%" score2="72%" description="Reliability of data structures and interfaces passed between modules." />
              <MetricRow label="Convention drift" score1="65%" score2="65%" description="Rate of deviation from established coding standards and conventions over time." />
              <MetricRow label="Cross-module arch" score1="52%" score2="52%" description="Architectural health of dependencies and interactions between core system modules." />
              <MetricRow label="Design coherence" score1="55%" score2="55%" description="Alignment of UI/UX implementations with the core design system." />
            </div>
          </div>

          {/* Right Panel */}
          <div className="flex-[1.2] border border-[#d1c7b7] rounded-sm p-4 sm:p-6 bg-[#eee9dc]">
            <div className="flex flex-col gap-1.5">
              <MetricRow label="Duplication" score1="63.3%" score2="63.3%" description="Percentage of unnecessarily repeated logic or copy-pasted code blocks." />
              <MetricRow label="Elegance" score1="58.7%" score2="58.7%" description="Simplicity, cleverness of algorithmic solutions, and code elegance." />
              <MetricRow label="Error consistency" score1="45%" score2="45%" description="Standardization in error catching, logging, and user-facing error messages." />
              <MetricRow label="Init coupling" score1="65%" score2="65%" description="Degree of tight coupling occurring during application or module initialization." />
              <MetricRow label="Security" score1="99.8%" score2="99.8%" score2Color="text-[#b5a895]" description="Surface area of security vulnerabilities and adherence to security best practices." />
              <MetricRow label="Stale migration" score1="60%" score2="60%" description="Presence of unused old database migrations or legacy data structures." />
              <MetricRow label="Structure nav" score1="58%" score2="58%" description="Ease of navigating the directory and file structure in the codebase." />
              <MetricRow label="Test health" score1="100%" score2="0%" description="Reliability, stability (flakiness), and execution speed of the test suite." />
              <MetricRow label="Test strategy" score1="20%" score2="20%" description="Balance and coverage quality between unit, integration, and end-to-end (e2e) tests." />
              <MetricRow label="Type safety" score1="65%" score2="65%" description="Accuracy, strictness of TypeScript/type definitions, and rate of 'any' usage." />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
