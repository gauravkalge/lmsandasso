import React from 'react';

// This component mimics the "CA" logo structure described in the PDF guidelines
// Using the specific colors: Blue #145886, Orange #F37920, Green #55B848
export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative w-12 h-10 flex-shrink-0">
        {/* Abstract representation of the CA Logo style */}
        <svg viewBox="0 0 100 80" className="w-full h-full">
            {/* The Blue 'CA' Base - Abstracted */}
            <path d="M20,60 C10,60 5,50 5,40 C5,20 20,10 40,10 L50,10" fill="none" stroke="#145886" strokeWidth="8" strokeLinecap="round" />
            <path d="M50,10 L70,60" fill="none" stroke="#145886" strokeWidth="8" strokeLinecap="round" />
            <path d="M60,35 L80,35" fill="none" stroke="#145886" strokeWidth="8" strokeLinecap="round" />
            
            {/* The Tricolor Ticks - Abstracted based on PDF guidance (Upside down tick mark) */}
            {/* Orange Tick */}
            <path d="M55,30 L75,22 L95,15" fill="none" stroke="#F37920" strokeWidth="4" strokeLinecap="round" />
             {/* Green Tick */}
            <path d="M60,40 L78,35 L95,28" fill="none" stroke="#55B848" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-serif font-bold text-lg leading-none text-ca-blue tracking-wide">L M SUNDESHA</span>
        <span className="text-xs uppercase tracking-widest text-slate-500 font-medium">And Associates</span>
      </div>
    </div>
  );
};