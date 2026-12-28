import React from 'react';
import { Star, Quote } from 'lucide-react';
import { siteData } from '../data/siteData';

export const Reviews = ({ lang }) => {
  return (
    <section id="reviews" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blush-100 px-4 py-1.5 rounded-full text-maroon-900 text-xs sm:text-sm font-semibold mb-4">
            <Star className="w-4 h-4 text-gold-600 fill-current" />
            <span>{lang === 'ur' ? 'کلائنٹ کے تبصرے' : 'Client Testimonials'}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-maroon-900 mb-4">
            {lang === 'ur' ? 'کلائنٹس کے پیارے الفاظ' : 'Kind Words from Brides'}
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            {lang === 'ur'
              ? 'یہ جگہ آپ کے اصل ریویوز کے لیے تیار ہے۔'
              : 'This space is ready for your real reviews.'}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteData.reviews.map((rev) => {
            const text = lang === 'ur' ? rev.urduText : rev.text;
            const role = lang === 'ur' ? rev.urduRole : rev.role;

            return (
              <div
                key={rev.id}
                className="bg-ivory-50/70 border border-blush-200 rounded-3xl p-8 shadow-md relative flex flex-col justify-between hover:shadow-xl transition-shadow"
              >
                <div className="absolute top-6 right-6 text-blush-300">
                  <Quote className="w-10 h-10 opacity-50" />
                </div>

                <div>

                  <p className="text-gray-700 text-base italic mb-6 leading-relaxed relative z-10">
                    "{text}"
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-blush-200/60">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-maroon-900">
                      {lang === 'ur' ? rev.urduName : rev.name}
                    </h3>
                    <span className="text-xs text-gold-600 font-medium">
                      {role}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
