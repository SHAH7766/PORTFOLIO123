'use client';

import { SafeImage } from '@/components/SafeImage';
import { Award, ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { stylists } from '@/data/stylists';
import { siteConfig } from '@/data/siteConfig';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      {/* Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-1.5 bg-[#D4AF37]/15 text-[#4A1525] px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#D4AF37]/30">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Our Story</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#4A1525] leading-tight">
            A Calm, Private Salon for Every Occasion
          </h1>
          <p className="text-sm sm:text-base text-[#7A6B5D] leading-relaxed">
            {siteConfig.name} is a women-only salon in Lahore for bridal makeup, hair and skin care. This is where your salon’s own story goes: how it began, and what makes it special.
          </p>
          <p className="text-sm sm:text-base text-[#7A6B5D] leading-relaxed">
            Every visit starts with a short talk about what you want. We keep the space private and clean, and we give each client the time she needs.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 bg-white rounded-2xl border border-[#E8E2D5] shadow-sm">
              <span className="font-serif text-3xl font-bold text-[#4A1525]">Private</span>
              <p className="text-xs text-[#7A6B5D] mt-1 font-medium">Ladies-only space</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-[#E8E2D5] shadow-sm">
              <span className="font-serif text-3xl font-bold text-[#4A1525]">Personal</span>
              <p className="text-xs text-[#7A6B5D] mt-1 font-medium">Trials and consultations</p>
            </div>
          </div>
        </div>

        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#D4AF37]">
          <SafeImage
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000"
            alt="Inside the salon"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A1525]/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-[#D4AF37]/40 shadow-xl">
            <p className="font-serif text-lg font-bold text-[#4A1525]">Your team, front and centre</p>
            <span className="text-xs text-[#7A6B5D] font-medium">Bridal, hair and skin artists</span>
          </div>
        </div>
      </div>

      {/* Standards Section */}
      <div className="bg-[#FAF4ED] border border-[#D4AF37]/40 rounded-3xl p-10 sm:p-14">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <Award className="w-10 h-10 text-[#D4AF37] mx-auto" />
          <h2 className="font-serif text-3xl font-bold text-[#4A1525]">What You Can Expect</h2>
          <p className="text-sm text-[#7A6B5D]">
            Clear standards for every visit, from the first message to the final look.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
            <h3 className="font-serif font-bold text-[#4A1525] text-lg">A Look Made for You</h3>
            <p className="text-xs text-[#7A6B5D] leading-relaxed">
              Bridal trials and consultations, so there are no surprises on the day.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
            <h3 className="font-serif font-bold text-[#4A1525] text-lg">Clean and Careful</h3>
            <p className="text-xs text-[#7A6B5D] leading-relaxed">
              Fresh tools, clean stations and gentle products for every client.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-[#E8E2D5] shadow-sm space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
            <h3 className="font-serif font-bold text-[#4A1525] text-lg">Healthy Hair</h3>
            <p className="text-xs text-[#7A6B5D] leading-relaxed">
              Colour, balayage and keratin planned around the condition of your hair.
            </p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Expert Stylists</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A1525]">Meet Our Master Artists</h2>
          <p className="text-sm text-[#7A6B5D]">
            Passionate professionals dedicated to bringing out your finest features with warmth and artistry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stylists.map((st) => (
            <div key={st.id} className="bg-white rounded-3xl overflow-hidden border border-[#E8E2D5] shadow-sm flex flex-col group">
              <div className="relative h-72 w-full overflow-hidden bg-[#FAF7F2]">
                <SafeImage
                  src={st.image}
                  alt={st.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#4A1525] mt-1">{st.name}</h3>
                  <p className="text-xs font-medium text-[#7A6B5D] mt-0.5">{st.role}</p>
                  <p className="text-xs text-[#6B5E53] mt-3 leading-relaxed">{st.bio}</p>
                </div>
                <div className="pt-3 border-t border-[#F2ECE1]">
                  <span className="text-[11px] font-semibold text-[#4A1525] bg-[#FAF7F2] px-2.5 py-1 rounded-md border border-[#D4AF37]/30 block text-center">
                    {st.specialty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
