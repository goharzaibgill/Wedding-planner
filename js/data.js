// ============================================================
// Pakistani Wedding Budget Planner — Complete Data
// Developer: Gohar Zaib Gill | Version 1.0 | July 2026
// ============================================================

// SVG Icon helper — call icon('venue') to get inline SVG
function icon(name, size, color) {
  size = size || 24;
  color = color || 'currentColor';
  return '<svg width="' + size + '" height="' + size + '" style="display:inline-block;vertical-align:middle;fill:none;stroke:' + color + ';stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;"><use href="#ic-' + name + '"/></svg>';
}

const CITIES = {
  Faisalabad: {
    venuePerHead: { min: 800, max: 2500 },
    cateringPerHead: { min: 1200, max: 3500 },
    photography: { min: 50000, max: 300000 },
    bridesDress: { min: 30000, max: 500000 },
    groomsDress: { min: 20000, max: 200000 },
    jewelry: { min: 50000, max: 500000 },
    decoration: { min: 80000, max: 800000 },
    mehndiFunc: { min: 50000, max: 400000 },
    carTransport: { min: 20000, max: 150000 },
    averageWedding: { min: 1500000, max: 2500000 }
  },
  Lahore: {
    venuePerHead: { min: 1500, max: 5000 },
    cateringPerHead: { min: 2000, max: 5000 },
    photography: { min: 80000, max: 500000 },
    bridesDress: { min: 50000, max: 800000 },
    groomsDress: { min: 30000, max: 300000 },
    jewelry: { min: 80000, max: 700000 },
    decoration: { min: 120000, max: 1200000 },
    mehndiFunc: { min: 80000, max: 600000 },
    carTransport: { min: 30000, max: 250000 },
    averageWedding: { min: 2500000, max: 5000000 }
  },
  Karachi: {
    venuePerHead: { min: 2000, max: 6000 },
    cateringPerHead: { min: 2500, max: 6000 },
    photography: { min: 100000, max: 600000 },
    bridesDress: { min: 60000, max: 1000000 },
    groomsDress: { min: 40000, max: 350000 },
    jewelry: { min: 100000, max: 1000000 },
    decoration: { min: 150000, max: 1500000 },
    mehndiFunc: { min: 100000, max: 800000 },
    carTransport: { min: 40000, max: 300000 },
    averageWedding: { min: 3000000, max: 6000000 }
  },
  Islamabad: {
    venuePerHead: { min: 1800, max: 5500 },
    cateringPerHead: { min: 2200, max: 5500 },
    photography: { min: 90000, max: 550000 },
    bridesDress: { min: 55000, max: 900000 },
    groomsDress: { min: 35000, max: 320000 },
    jewelry: { min: 90000, max: 800000 },
    decoration: { min: 130000, max: 1300000 },
    mehndiFunc: { min: 90000, max: 700000 },
    carTransport: { min: 35000, max: 280000 },
    averageWedding: { min: 2800000, max: 5500000 }
  },
  Multan: {
    venuePerHead: { min: 700, max: 2000 },
    cateringPerHead: { min: 1000, max: 3000 },
    photography: { min: 40000, max: 250000 },
    bridesDress: { min: 25000, max: 400000 },
    groomsDress: { min: 15000, max: 150000 },
    jewelry: { min: 40000, max: 400000 },
    decoration: { min: 60000, max: 600000 },
    mehndiFunc: { min: 40000, max: 300000 },
    carTransport: { min: 15000, max: 120000 },
    averageWedding: { min: 1200000, max: 2000000 }
  },
  Rawalpindi: {
    venuePerHead: { min: 1200, max: 4000 },
    cateringPerHead: { min: 1800, max: 4500 },
    photography: { min: 70000, max: 400000 },
    bridesDress: { min: 45000, max: 700000 },
    groomsDress: { min: 25000, max: 250000 },
    jewelry: { min: 70000, max: 600000 },
    decoration: { min: 100000, max: 900000 },
    mehndiFunc: { min: 70000, max: 500000 },
    carTransport: { min: 25000, max: 200000 },
    averageWedding: { min: 2000000, max: 4000000 }
  },
  Peshawar: {
    venuePerHead: { min: 600, max: 1800 },
    cateringPerHead: { min: 900, max: 2800 },
    photography: { min: 35000, max: 200000 },
    bridesDress: { min: 20000, max: 350000 },
    groomsDress: { min: 12000, max: 120000 },
    jewelry: { min: 35000, max: 350000 },
    decoration: { min: 50000, max: 500000 },
    mehndiFunc: { min: 35000, max: 250000 },
    carTransport: { min: 12000, max: 100000 },
    averageWedding: { min: 1000000, max: 1800000 }
  },
  Quetta: {
    venuePerHead: { min: 500, max: 1500 },
    cateringPerHead: { min: 800, max: 2500 },
    photography: { min: 30000, max: 180000 },
    bridesDress: { min: 18000, max: 300000 },
    groomsDress: { min: 10000, max: 100000 },
    jewelry: { min: 30000, max: 300000 },
    decoration: { min: 40000, max: 400000 },
    mehndiFunc: { min: 30000, max: 200000 },
    carTransport: { min: 10000, max: 80000 },
    averageWedding: { min: 800000, max: 1500000 }
  }
};

const BUDGET_CATEGORIES = [
  {
    id: 'venue',
    name: 'Venue / Shaadi Hall',
    icon: 'venue',
    percent: { simple: 20, medium: 25, grand: 30 },
    subItems: [
      { id: 'venue_hall', name: 'Shaadi Hall Rental', icon: 'building' },
      { id: 'venue_chairs', name: 'Chairs & Tables Rental', icon: 'chair' },
      { id: 'venue_generator', name: 'Generator Backup', icon: 'bolt' },
      { id: 'venue_security', name: 'Security Staff', icon: 'shield' }
    ]
  },
  {
    id: 'catering',
    name: 'Catering / Khana',
    icon: 'catering',
    percent: { simple: 30, medium: 28, grand: 25 },
    subItems: [
      { id: 'cat_food', name: 'Main Food (per plate)', icon: 'bowl' },
      { id: 'cat_drinks', name: 'Drinks & Juices', icon: 'cup' },
      { id: 'cat_mithai', name: 'Mithai / Sweets', icon: 'candy' },
      { id: 'cat_staff', name: 'Waiters & Staff', icon: 'user' }
    ]
  },
  {
    id: 'photography',
    name: 'Photography / Camera',
    icon: 'camera',
    percent: { simple: 8, medium: 10, grand: 12 },
    subItems: [
      { id: 'photo_day', name: 'Photography (Full Day)', icon: 'camera' },
      { id: 'photo_video', name: 'Videography', icon: 'film' },
      { id: 'photo_drone', name: 'Drone Footage', icon: 'drone' },
      { id: 'photo_album', name: 'Album & Prints', icon: 'book' },
      { id: 'photo_reels', name: 'Reels Editing', icon: 'reel' }
    ]
  },
  {
    id: 'decoration',
    name: 'Decoration / Sajawat',
    icon: 'flower',
    percent: { simple: 10, medium: 12, grand: 15 },
    subItems: [
      { id: 'dec_stage', name: 'Stage Decoration', icon: 'stage' },
      { id: 'dec_flowers', name: 'Flower Decoration', icon: 'flower' },
      { id: 'dec_lighting', name: 'Lighting Setup', icon: 'light' },
      { id: 'dec_car', name: 'Car Decoration', icon: 'car' },
      { id: 'dec_mehndi', name: 'Mehndi Decoration', icon: 'star' }
    ]
  },
  {
    id: 'bride_dress',
    name: 'Bride Dress / Dulhan ka Libaas',
    icon: 'bride',
    percent: { simple: 8, medium: 8, grand: 8 },
    subItems: [
      { id: 'bride_main', name: 'Main Bridal Dress', icon: 'bride' },
      { id: 'bride_mehndi', name: 'Mehndi Outfit', icon: 'hand' },
      { id: 'bride_walima', name: 'Walima Outfit', icon: 'gem' },
      { id: 'bride_shoes', name: 'Shoes & Accessories', icon: 'shoe' }
    ]
  },
  {
    id: 'groom_dress',
    name: 'Groom Dress / Dulha ka Libaas',
    icon: 'groom',
    percent: { simple: 4, medium: 4, grand: 4 },
    subItems: [
      { id: 'groom_main', name: 'Sherwani / Suit', icon: 'groom' },
      { id: 'groom_mehndi', name: 'Mehndi Outfit', icon: 'shirt' },
      { id: 'groom_walima', name: 'Walima Suit', icon: 'tie' },
      { id: 'groom_shoes', name: 'Shoes & Accessories', icon: 'shoe' }
    ]
  },
  {
    id: 'jewelry',
    name: 'Jewelry / Zevar',
    icon: 'gem',
    percent: { simple: 10, medium: 8, grand: 6 },
    subItems: [
      { id: 'jew_necklace', name: 'Necklace Set', icon: 'necklace' },
      { id: 'jew_earrings', name: 'Earrings / Jhoomar', icon: 'diamond' },
      { id: 'jew_bangles', name: 'Bangles / Churiyan', icon: 'bangles' },
      { id: 'jew_other', name: 'Other Jewelry', icon: 'gem' }
    ]
  },
  {
    id: 'mehndi',
    name: 'Mehndi Function',
    icon: 'hand',
    percent: { simple: 5, medium: 8, grand: 10 },
    subItems: [
      { id: 'mehndi_artist', name: 'Mehndi Artist', icon: 'hand' },
      { id: 'mehndi_music', name: 'Dholki / Music', icon: 'music' },
      { id: 'mehndi_decor', name: 'Mehndi Decor', icon: 'lantern' },
      { id: 'mehndi_food', name: 'Special Mehndi Food', icon: 'food' }
    ]
  },
  {
    id: 'transport',
    name: 'Car / Transport',
    icon: 'car',
    percent: { simple: 3, medium: 5, grand: 5 },
    subItems: [
      { id: 'trans_barat', name: 'Baraat Car', icon: 'car' },
      { id: 'trans_walima', name: 'Walima Car', icon: 'taxi' },
      { id: 'trans_guest', name: 'Guest Transport', icon: 'bus' },
      { id: 'trans_pindi', name: 'Dholki / Band', icon: 'trumpet' }
    ]
  },
  {
    id: 'misc',
    name: 'Miscellaneous / Deegar',
    icon: 'gift',
    percent: { simple: 2, medium: 2, grand: 3 },
    subItems: [
      { id: 'misc_cards', name: 'Invitation Cards', icon: 'envelope' },
      { id: 'misc_gifts', name: 'Return Gifts', icon: 'gift' },
      { id: 'misc_honeymoon', name: 'Honeymoon', icon: 'plane' },
      { id: 'misc_other', name: 'Other Expenses', icon: 'clipboard' }
    ]
  }
];

const WEDDING_TYPES = [
  { value: 'simple', label: 'Simple / Sadgi', icon: 'flower' },
  { value: 'medium', label: 'Medium / Darmiyana', icon: 'gem' },
  { value: 'grand', label: 'Grand / Shaandar', icon: 'star' }
];

const CHECKLIST_DATA = [
  {
    months: 12,
    title: '12 Months Before',
    icon: 'calendar',
    tasks: [
      'Set final wedding date (Shubh Muhurat)',
      'Fix total budget with family',
      'Book wedding venue / shaadi hall',
      'Book photographer & videographer',
      'Send save-the-date cards',
      'Start looking for bride & groom dresses',
      'Decide on wedding events: Mayun, Mehndi, Baraat, Walima'
    ]
  },
  {
    months: 9,
    title: '9 Months Before',
    icon: 'heart',
    tasks: [
      'Book caterer / khana wala',
      'Order bride\'s main wedding dress',
      'Order groom\'s sherwani',
      'Book mehndi artist',
      'Plan honeymoon destinations',
      'Start jewelry shopping'
    ]
  },
  {
    months: 6,
    title: '6 Months Before',
    icon: 'gem',
    tasks: [
      'Book decoration service',
      'Book hair & makeup artist',
      'Arrange mehndi outfits',
      'Book DJ / dholki group',
      'Book wedding car',
      'Start weight loss / fitness routine'
    ]
  },
  {
    months: 3,
    title: '3 Months Before',
    icon: 'envelope',
    tasks: [
      'Send formal wedding invitations',
      'Finalize guest list',
      'Book walima venue (if different)',
      'Arrange bridal jewelry',
      'Book car decoration service',
      'Plan wedding rehearsal'
    ]
  },
  {
    months: 1,
    title: '1 Month Before',
    icon: 'clock',
    tasks: [
      'Final guest count to caterer',
      'Confirm all vendor bookings',
      'Wedding rehearsal with family',
      'Prepare shaadi bags (dholki favors)',
      'Final dress fitting',
      'Arrange cash for vendor payments',
      'Book beauty parlour appointments'
    ]
  },
  {
    months: 0,
    title: 'Wedding Week & Day',
    icon: 'star',
    tasks: [
      'Get ready 3 hours before baraat',
      'Emergency kit ready (safety pins, makeup, medicines)',
      'Confirm arrival time with all vendors',
      'Keep all vendor payments ready',
      'Designate someone for vendor coordination',
      'Keep water & snacks for family',
      'Enjoy your special day!'
    ]
  }
];

const FAISALABAD_VENDORS = {
  venues: [
    { name: 'Grand Marquee Faisalabad', area: 'D-Ground', rating: 4.8, priceRange: 'Rs. 2000-3500/head', capacity: '1000-2000', phone: '+92-300-1234567', features: ['AC Hall', 'Parking 500+', 'In-house Catering'] },
    { name: 'Royal Garden Marquee', area: 'Sargodha Road', rating: 4.7, priceRange: 'Rs. 1800-3000/head', capacity: '800-1500', phone: '+92-321-7654321', features: ['Open Lawn', 'AC Hall', 'Stage'] },
    { name: 'Dynasty Marquee', area: 'Bypass Road', rating: 4.6, priceRange: 'Rs. 1500-2800/head', capacity: '600-1200', phone: '+92-333-9876543', features: ['Modern Decor', 'Parking', 'Generator'] },
    { name: 'Crown Marquee', area: 'Ghulam Muhammad Abad', rating: 4.5, priceRange: 'Rs. 1200-2200/head', capacity: '500-1000', phone: '+92-345-1122334', features: ['Elegant Hall', 'Stage', 'VIP Lounge'] },
    { name: 'Pearl Continental Hall', area: 'Clock Tower', rating: 4.9, priceRange: 'Rs. 2500-4500/head', capacity: '1200-2500', phone: '+92-300-5566778', features: ['5-Star', 'Valet', 'In-house Everything'] },
    { name: 'Al-Fatah Marquee', area: 'Madina Town', rating: 4.4, priceRange: 'Rs. 1000-2000/head', capacity: '400-800', phone: '+92-311-9988776', features: ['Budget Friendly', 'Parking', 'AC'] },
    { name: 'Green City Marquee', area: 'Susan Road', rating: 4.3, priceRange: 'Rs. 1100-2100/head', capacity: '500-900', phone: '+92-322-4455667', features: ['Garden View', 'Stage', 'Sound System'] },
    { name: 'The Orchid Marquee', area: 'People\'s Colony', rating: 4.6, priceRange: 'Rs. 1600-2900/head', capacity: '700-1400', phone: '+92-334-8877665', features: ['Modern Theme', 'Lighting', 'AC Hall'] },
    { name: 'Chenab Club & Marquee', area: 'Canal Road', rating: 4.5, priceRange: 'Rs. 1400-2600/head', capacity: '600-1200', phone: '+92-341-2233445', features: ['Riverside', 'Open Air', 'Hall'] },
    { name: 'Faisalabad Serena (Small Hall)', area: 'Club Road', rating: 4.9, priceRange: 'Rs. 3000-5000/head', capacity: '300-600', phone: '+92-41-8800000', features: ['Luxury', 'Valet', 'Premium'] }
  ],
  photographers: [
    { name: 'Studio 9 Photography', area: 'D-Ground', rating: 4.8, priceRange: 'Rs. 80000-250000', packages: ['Basic', 'Premium', 'Royal'], phone: '+92-300-1111222' },
    { name: 'Capture Moments Studio', area: 'Madina Town', rating: 4.7, priceRange: 'Rs. 60000-200000', packages: ['Half Day', 'Full Day', '2-Day'], phone: '+92-321-3334445' },
    { name: 'Royal Photography', area: 'Susan Road', rating: 4.6, priceRange: 'Rs. 70000-220000', packages: ['Photo', 'Photo+Video', 'Premium'], phone: '+92-333-5556667' },
    { name: 'Pixel Perfect Studio', area: 'Clock Tower', rating: 4.5, priceRange: 'Rs. 50000-180000', packages: ['Economy', 'Standard', 'Deluxe'], phone: '+92-345-7778889' },
    { name: 'Artistic Eye Photography', area: 'Bypass Road', rating: 4.7, priceRange: 'Rs. 90000-280000', packages: ['Classic', 'Premium', 'Luxury'], phone: '+92-300-9990001' },
    { name: 'Faisalabad Films', area: 'Ghulam Muhammad Abad', rating: 4.4, priceRange: 'Rs. 45000-150000', packages: ['Basic Video', 'Cinematic', 'Full Package'], phone: '+92-311-2223334' },
    { name: 'Shutter Kings', area: 'People\'s Colony', rating: 4.6, priceRange: 'Rs. 65000-210000', packages: ['Photo Only', 'Photo+Video', 'Drone+Album'], phone: '+92-322-4445556' },
    { name: 'Wedding Stories Studio', area: 'Canal Road', rating: 4.8, priceRange: 'Rs. 100000-350000', packages: ['Silver', 'Gold', 'Platinum'], phone: '+92-334-6667778' }
  ],
  caterers: [
    { name: 'Khan Catering Services', area: 'D-Ground', rating: 4.7, priceRange: 'Rs. 1500-3000/plate', speciality: ['Pakistani', 'BBQ', 'Chinese'], phone: '+92-300-1234000' },
    { name: 'Royal Kitchen Caterers', area: 'Madina Town', rating: 4.6, priceRange: 'Rs. 1800-3500/plate', speciality: ['Continental', 'Pakistani', 'Live Food Stations'], phone: '+92-321-5678000' },
    { name: 'Faisalabad Foods', area: 'Susan Road', rating: 4.5, priceRange: 'Rs. 1200-2500/plate', speciality: ['Daigi Khana', 'BBQ', 'Mithai'], phone: '+92-333-9012000' },
    { name: 'Tawa & Tandoor Catering', area: 'Clock Tower', rating: 4.4, priceRange: 'Rs. 1000-2200/plate', speciality: ['Desi Food', 'Tandoori', 'BBQ'], phone: '+92-345-3456000' },
    { name: 'Grand Kitchen Services', area: 'Bypass Road', rating: 4.8, priceRange: 'Rs. 2000-4000/plate', speciality: ['Premium', 'International', 'Live Cooking'], phone: '+92-300-7890000' },
    { name: 'Shan Foods Catering', area: 'Ghulam Muhammad Abad', rating: 4.3, priceRange: 'Rs. 900-2000/plate', speciality: ['Budget Friendly', 'Pakistani', 'Sweet Dishes'], phone: '+92-311-2345000' }
  ],
  makeup: [
    { name: 'Glammour Beauty Parlour', area: 'D-Ground', rating: 4.8, priceRange: 'Rs. 50000-150000', packages: ['Basic', 'Bridal', 'Bridal+Mehndi'], phone: '+92-300-1111000' },
    { name: 'Sonia Kashif Beauty', area: 'Madina Town', rating: 4.7, priceRange: 'Rs. 40000-120000', packages: ['Party', 'Bridal', 'Full Package'], phone: '+92-321-2222000' },
    { name: 'Glow Studio', area: 'Susan Road', rating: 4.6, priceRange: 'Rs. 35000-100000', packages: ['Mehndi', 'Baraat', 'Walima'], phone: '+92-333-3333000' },
    { name: 'Bridal Glow Parlour', area: 'Clock Tower', rating: 4.5, priceRange: 'Rs. 30000-90000', packages: ['Single Event', 'All Events', 'With Hair'], phone: '+92-345-4444000' },
    { name: 'Noor Beauty Lounge', area: 'People\'s Colony', rating: 4.7, priceRange: 'Rs. 45000-130000', packages: ['Basic', 'Royal', 'Destination'], phone: '+92-300-5555000' }
  ],
  decoration: [
    { name: 'Royal Decorators', area: 'D-Ground', rating: 4.8, priceRange: 'Rs. 100000-500000', speciality: ['Stage', 'Floral', 'Theme'], phone: '+92-300-6666000' },
    { name: 'Floral Fantasy Events', area: 'Madina Town', rating: 4.7, priceRange: 'Rs. 80000-400000', speciality: ['Fresh Flowers', 'Lighting', 'Stage'], phone: '+92-321-7777000' },
    { name: 'Star Decoration Services', area: 'Susan Road', rating: 4.5, priceRange: 'Rs. 60000-300000', speciality: ['Budget Decor', 'Mehndi', 'Lighting'], phone: '+92-333-8888000' },
    { name: 'Luxury Events Faisalabad', area: 'Canal Road', rating: 4.9, priceRange: 'Rs. 150000-800000', speciality: ['Premium', 'International Theme', 'Complete'], phone: '+92-345-9999000' },
    { name: 'Dream Decorators', area: 'Bypass Road', rating: 4.4, priceRange: 'Rs. 50000-250000', speciality: ['Simple', 'Elegant', 'Floral'], phone: '+92-300-1010100' }
  ],
  cars: [
    { name: 'Faisalabad Wedding Cars', area: 'D-Ground', rating: 4.7, priceRange: 'Rs. 25000-80000', cars: ['Corolla', 'Civic', 'Mercedes', 'BMW'], phone: '+92-300-2020200' },
    { name: 'Royal Ride Rentals', area: 'Madina Town', rating: 4.6, priceRange: 'Rs. 30000-100000', cars: ['Fortuner', 'Land Cruiser', 'Audi', 'Mercedes'], phone: '+92-321-3030300' },
    { name: 'Luxury Car Service', area: 'Susan Road', rating: 4.8, priceRange: 'Rs. 40000-150000', cars: ['Rolls Royce', 'BMW 7', 'Mercedes S', 'Audi A8'], phone: '+92-333-4040400' },
    { name: 'Desi Dholki Band', area: 'Clock Tower', rating: 4.5, priceRange: 'Rs. 15000-50000', cars: ['Dholki Group', 'Baraat Band', 'DJ + Dhol'], phone: '+92-345-5050500' }
  ],
  mehndi: [
    { name: 'Mehndi Queen Studio', area: 'D-Ground', rating: 4.9, priceRange: 'Rs. 3000-15000/hands', speciality: ['Bridal Mehndi', 'Arabic', 'Pakistani'], phone: '+92-300-6060600' },
    { name: 'Henna Art Faisalabad', area: 'Madina Town', rating: 4.7, priceRange: 'Rs. 2000-10000/hands', speciality: ['Traditional', 'Modern', 'Party'], phone: '+92-321-7070700' },
    { name: 'Dholki Group Faisalabad', area: 'People\'s Colony', rating: 4.6, priceRange: 'Rs. 20000-80000/event', speciality: ['Live Dholki', 'Music', 'Games'], phone: '+92-333-8080800' },
    { name: 'Mehndi Night Organizers', area: 'Susan Road', rating: 4.5, priceRange: 'Rs. 50000-200000/event', speciality: ['Complete Mehndi Night', 'Decor', 'DJ'], phone: '+92-345-9090900' }
  ],
  cakes: [
    { name: 'Cakes & Bakes Faisalabad', area: 'D-Ground', rating: 4.8, priceRange: 'Rs. 3000-15000', speciality: ['Wedding Cake', 'Custom Design', '3-Tier'], phone: '+92-300-1010101' },
    { name: 'Sweet Delights Bakery', area: 'Madina Town', rating: 4.7, priceRange: 'Rs. 2500-12000', speciality: ['Fondant', 'Cream', 'Theme Cakes'], phone: '+92-321-2020202' },
    { name: 'Bread & Beyond', area: 'Susan Road', rating: 4.5, priceRange: 'Rs. 2000-10000', speciality: ['Wedding', 'Mehndi', 'Walima'], phone: '+92-333-3030303' },
    { name: 'The Cake Factory', area: 'Clock Tower', rating: 4.6, priceRange: 'Rs. 3500-18000', speciality: ['Luxury', 'Custom', 'Multi-Tier'], phone: '+92-345-4040404' }
  ]
};

const VENDOR_CATEGORIES = [
  { id: 'venues', name: 'Shaadi Halls / Venues', icon: 'venue' },
  { id: 'photographers', name: 'Photographers', icon: 'camera' },
  { id: 'caterers', name: 'Caterers / Khana', icon: 'catering' },
  { id: 'makeup', name: 'Makeup Artists', icon: 'gem' },
  { id: 'decoration', name: 'Decoration Services', icon: 'flower' },
  { id: 'cars', name: 'Wedding Cars & Dholki', icon: 'car' },
  { id: 'mehndi', name: 'Mehndi Artists & Programs', icon: 'hand' },
  { id: 'cakes', name: 'Wedding Cakes', icon: 'cake' }
];

const COLORS = ['#8b1a4a', '#c9a84c', '#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22', '#34495e'];

function formatPKR(amount) {
  if (amount === undefined || amount === null || isNaN(amount)) return 'Rs. 0';
  return 'Rs. ' + Math.round(amount).toLocaleString('en-PK');
}

function getCityAverage(city, type) {
  const cityData = CITIES[city];
  if (!cityData || !cityData[type]) return { min: 0, max: 0 };
  return cityData[type];
}

function calculateBudgetAllocation(totalBudget, weddingType) {
  const allocations = {};
  BUDGET_CATEGORIES.forEach(cat => {
    const percent = cat.percent[weddingType] || cat.percent.medium;
    allocations[cat.id] = Math.round(totalBudget * percent / 100);
  });
  return allocations;
}

function calculateCateringEstimate(guestCount, city, level) {
  const cityData = CITIES[city];
  if (!cityData) return 0;
  const perHead = level === 'min' ? cityData.cateringPerHead.min : cityData.cateringPerHead.max;
  return guestCount * perHead;
}

function getGuestOptimizer(totalBudget, city, weddingType) {
  const cityData = CITIES[city];
  if (!cityData) return { maxGuests: 0, suggestedGuests: 0 };
  const cateringPercent = BUDGET_CATEGORIES.find(c => c.id === 'catering').percent[weddingType] || 28;
  const cateringBudget = totalBudget * cateringPercent / 100;
  const avgPerHead = (cityData.cateringPerHead.min + cityData.cateringPerHead.max) / 2;
  const maxGuests = Math.floor(cateringBudget / avgPerHead);
  const suggestedGuests = Math.floor(cateringBudget / cityData.cateringPerHead.max);
  return { maxGuests, suggestedGuests };
}

function generateInstallmentPlan(totalBudget, months = 12) {
  const monthly = Math.ceil(totalBudget / months);
  const plan = [];
  for (let i = 1; i <= months; i++) {
    plan.push({
      month: i,
      amount: monthly,
      cumulative: monthly * i
    });
  }
  return plan;
}
