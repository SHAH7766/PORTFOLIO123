import { BridalPackage } from '@/types';

export const bridalPackages: BridalPackage[] = [
  {
    id: 'pkg-classic',
    name: 'Classic Elegance Bridal Package',
    tagline: 'Timeless grace for the modern minimalist bride',
    price: 65000,
    originalPrice: 80000,
    inclusions: [
      'Signature Bridal Makeup (HD / Airbrush)',
      'Professional Bridal Hairstyling & Dupatta Setting',
      'Luxury Mink Eyelashes & Lens Application',
      'Classic Manicure & Pedicure',
      'Full Arms & Legs Rica Wax',
      'Eyebrow & Upper Lip Threading',
      'Complimentary Skin Polishing / Clean-up prior to event'
    ],
    image: 'https://images.unsplash.com/photo-1600685890506-593fdf55949b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'pkg-premium',
    name: 'Royal Maharani Bridal Package',
    tagline: 'Our most popular comprehensive royal makeover experience',
    price: 95000,
    originalPrice: 120000,
    popular: true,
    inclusions: [
      'Premium Royal Bridal Makeup (Airbrush + Glitter Glam)',
      'Advanced Bridal Hairstyling, Hair Extensions & Dupatta Setting',
      'HydraFacial (done 3 days prior)',
      'Royal Spa Manicure & Pedicure with Paraffin Wax',
      'Full Body Rica Wax',
      'Bridal Trial Session Included',
      'Body Polishing & Glow Treatment',
      'Jewelry & Veil Draping Assistance'
    ],
    image: 'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'pkg-luxury',
    name: 'Imperial Luxe Complete Bridal Suite',
    tagline: 'The ultimate VIP experience for Barat / Walima with senior artists',
    price: 140000,
    originalPrice: 175000,
    inclusions: [
      'Two Looks (e.g. Barat & Valima OR Engagement & Bridal Day)',
      'Personal attention from our senior stylist',
      '24K Gold Glowing Facial + HydraFacial Treatment',
      'Luxury Spa Mani-Pedi & Gelish Extensions',
      'Full Body Organic Sugar & Rica Waxing',
      'Bridal Heavy Arabic Mehndi Included',
      'VIP Private Dressing Suite Access with Refreshments',
      'Post-Wedding Hair Repair Spa Treatment'
    ],
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800',
  }
];
