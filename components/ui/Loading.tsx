import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`animate-pulse bg-slate-200 rounded ${className}`}></div>
);

export const ServiceCardSkeleton = () => (
  <div className="bg-white rounded-lg shadow-md p-8 border border-gray-100 h-full">
    <Skeleton className="w-12 h-12 mb-6 rounded-lg" />
    <Skeleton className="h-7 w-3/4 mb-4" />
    <div className="space-y-2 mb-6">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
    <div className="space-y-3 mt-4">
      <div className="flex items-center">
        <Skeleton className="w-2 h-2 rounded-full mr-2" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <div className="flex items-center">
        <Skeleton className="w-2 h-2 rounded-full mr-2" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
    <Skeleton className="h-4 w-24 mt-6" />
  </div>
);

export const TestimonialSkeleton = () => (
  <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 relative h-full">
    <Skeleton className="h-10 w-10 mb-6 opacity-20" />
    <div className="space-y-2 mb-6">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
    <div>
      <Skeleton className="h-5 w-32 mb-2" />
      <Skeleton className="h-4 w-24" />
    </div>
  </div>
);

export const ServiceDetailSkeleton = () => (
  <div className="bg-white min-h-screen pb-20">
    <div className="bg-ca-blue h-96 w-full relative overflow-hidden">
       {/* Simulate the header content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <Skeleton className="h-4 w-32 bg-blue-400/50 mb-6" />
        <div className="flex items-center gap-4 mb-4">
          <Skeleton className="h-16 w-16 bg-blue-400/50 rounded-lg" />
          <Skeleton className="h-10 w-64 bg-blue-400/50" />
        </div>
        <div className="space-y-2 mt-4 max-w-2xl">
            <Skeleton className="h-5 w-full bg-blue-400/50" />
            <Skeleton className="h-5 w-5/6 bg-blue-400/50" />
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-sm">
           <Skeleton className="h-8 w-40 mb-6" />
           <div className="space-y-4 mb-10">
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-full" />
             <Skeleton className="h-4 w-4/5" />
           </div>
           <Skeleton className="h-8 w-40 mb-6" />
           <div className="space-y-4">
             {[1,2,3,4,5,6].map(i => <Skeleton key={i} className="h-16 w-full rounded-lg" />)}
           </div>
        </div>
        <div className="lg:col-span-1 space-y-8">
           <Skeleton className="h-64 w-full rounded-xl" />
           <Skeleton className="h-48 w-full rounded-xl" />
        </div>
      </div>
    </div>
  </div>
);