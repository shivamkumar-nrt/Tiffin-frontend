/** NetDine brand + SEO constants, shared by the landing page, metadata, sitemap and JSON-LD. */
export const SITE = {
  name: 'NetDine',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://tiffin-frontend-livid.vercel.app').replace(/\/$/, ''),
  title: 'NetDine – Home-Style Tiffin Service & Daily Meal Delivery',
  tagline: 'Home-style tiffin, delivered every day',
  description:
    'NetDine is a home-style tiffin service for professionals, students and offices. Order fresh full or half thalis for lunch and dinner, track every meal online, pay your monthly balance by UPI and download PDF invoices.',
  keywords: [
    'tiffin service',
    'home-style tiffin',
    'daily tiffin delivery',
    'monthly tiffin subscription',
    'office tiffin service',
    'veg thali delivery',
    'lunch and dinner tiffin',
    'ghar jaisa khana',
    'online tiffin booking',
    'tiffin with UPI payment',
    'NetDine',
  ],
  phone: '+91 62017 63368',
  phoneHref: 'tel:+916201763368',
  whatsappHref: 'https://wa.me/916201763368',
  email: 'shivamstm01@gmail.com',
  timings: {
    lunch: '12:00 PM – 2:30 PM',
    dinner: '7:30 PM – 9:30 PM',
    days: 'Monday to Sunday',
  },
} as const;
