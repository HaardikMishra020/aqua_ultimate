export const SUPPORT_PHONE = '+919219265755';

export const NATIONAL_MODELS = [
  {
    id: 'wc-650',
    name: 'WC-650',
    amazonUrl: 'https://www.amazon.in/gp/product/B0DV98879N',
    imageId: 'wc-650-wc_o1vwur',
    heroImageId: 'wc-650',
    description: 'Aqua Ultimate water conditioner for household water lines.',
  },
  {
    id: 'wc-1000',
    name: 'WC-1000',
    amazonUrl: 'https://www.amazon.in/gp/product/B0DCJKY89P',
    imageId: 'wc-1000-wc_vb1pcn',
    heroImageId: 'wc-1000',
    description: 'Aqua Ultimate water conditioner for household water lines.',
  },
];

export const OTHER_PRODUCTS = [
  { id: 'wc-1000', name: 'WC-1000', category: 'Water Conditioner', imageId: 'wc-1000-wc_vb1pcn', price: 18500, previousPrice: 24500, nationwide: true },
  { id: 'wc-650', name: 'WC-650', category: 'Water Conditioner', imageId: 'wc-650-wc_o1vwur', price: 11990, previousPrice: 14999, nationwide: true },
  { id: 'shower-conditioner', name: 'Shower Conditioner', category: 'Water Conditioner', comingSoon: true },
  { id: 'manual-10', name: 'Manual 10', category: 'RO System', imageId: '6_gvr00w', price: 8990 },
  { id: 'manual-20', name: 'Manual 20', category: 'RO System', imageId: '6_gvr00w', price: 11990 },
  { id: 'sf', name: 'SF', category: 'RO System', imageId: 'Untitled_design_2_d9m8vo', price: 14500 },
  { id: 'pw-31', name: 'PW 31', category: 'RO System', imageId: '1_vhnj8b', price: 10490 },
  { id: 'commercial-40', name: 'Commercial 40 ltr/hr', category: 'RO System', imageId: 'Untitled_design_3_fvrnwd', price: 29990 },
  { id: 'industrial-1000', name: 'Industrial 1000 Ltr/hr', category: 'RO System', imageId: '3_je0lnj', price: 240000 },
  { id: 'alkaline-15', name: '15 lph Alkaline', category: 'RO System', imageId: '5_zagyy7', price: 13990 },
  { id: 'under-sink', name: 'Under Sink', category: 'RO System', imageId: '2_vnspya', price: 15490 },
  { id: 'water-softener', name: 'Water Softener', category: 'Water Softener', imageId: 'Untitled_design_4_c0hwcv', price: 95000 },
  { id: 'easy-flush', name: 'Easy Flush Sand Filter', category: 'Whole House Water Filter', imageId: 'Flush_Filter_Image_ybaddf', price: 15990 },
];

export const getWhatsAppUrl = (message = 'Hi! I need help choosing an Aqua Ultimate water conditioner.') =>
  `https://wa.me/${SUPPORT_PHONE}?text=${encodeURIComponent(message)}`;
