'use client';

import { Sparkles } from 'lucide-react';
import { testimonials } from '@/data/testimonials';

export default function ReviewsPage() {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 bg-[#D4AF37]/15 text-[#4A1525] px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#D4AF37]/30">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Reviews</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#4A1525]">
          Kind Words from Clients
        </h1>
        <p className="text-sm sm:text-base text-[#7A6B5D] leading-relaxed">
          This page is ready for your real reviews. They can also link to your Google page.
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white p-8 rounded-3xl border border-[#E8E2D5] shadow-sm flex flex-col justify-between space-y-6">
              <p className="text-sm text-[#5C5248] italic leading-relaxed">&ldquo;{t.comment}&rdquo;</p>
              <div className="pt-4 border-t border-[#F2ECE1]">
                <h3 className="font-serif font-bold text-[#4A1525] text-base">{t.name}</h3>
                <span className="text-xs text-[#7A6B5D]">{t.serviceUsed}</span>
              </div>
            </div>
        ))}
      </div>
    </div>
  );
}
