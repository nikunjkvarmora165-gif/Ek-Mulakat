import heroInteriorImg from '../assets/images/hero_cafe_interior_1798629734386.jpg';
import coffeeImg from '../assets/images/menu_signature_coffee_1798629736536.jpg';
import pizzaImg from '../assets/images/menu_delicious_bites_1798629736810.jpg';
import pastaImg from '../assets/images/menu_pasta_italian_1798630394224.jpg';
import dessertsImg from '../assets/images/menu_sweet_treats_1798629737701.jpg';
import mocktailsImg from '../assets/images/menu_mocktails_shakes_1798630391808.jpg';
import dateTableImg from '../assets/images/date_experience_table_1798629736879.jpg';

export type MenuCategory = 'all' | 'coffee' | 'pizza' | 'pasta' | 'desserts' | 'mocktails';

export interface MenuCategoryCard {
  id: Exclude<MenuCategory, 'all'>;
  title: string;
  tagline: string;
  startingPrice: number;
  image: string;
  alt: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  name: string;
  description: string;
  price: number;
  note?: string;
}

export interface DateExperience {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  price: number;
  includes: string[];
}

export interface Reservation {
  id: string;
  reference: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  experienceId: string;
  seating: string;
  pairedItems: string[];
  notes: string;
  createdAt: string;
}

export const CAFE_IMAGES = {
  heroInterior: heroInteriorImg,
  coffee: coffeeImg,
  pizza: pizzaImg,
  pasta: pastaImg,
  desserts: dessertsImg,
  mocktails: mocktailsImg,
  dateTable: dateTableImg,
} as const;

export const CAFE_INFO = {
  name: 'Ek Mulakat',
  subtitle: 'The Date Café',
  motto: 'Every Meeting Has a Story.',
  address: 'Near Kalawad Road, Rajkot, Gujarat 360005',
  hours: '11:00 AM – 11:30 PM',
  hoursNote: 'Open daily',
  phoneDisplay: '+91 92929 10001',
  phoneHref: 'tel:+919292910001',
  whatsappNumber: '919292910001',
  instagramUrl: 'https://instagram.com/',
  instagramHandle: '@ekmulakat.rajkot',
} as const;

export const HOSPITALITY_HIGHLIGHTS = [
  { label: 'Hours', value: '11:00 AM – 11:30 PM' },
  { label: 'Location', value: 'Kalawad Road, Rajkot' },
  { label: 'Seating', value: 'Window booths & corners' },
  { label: 'Kitchen', value: '100% pure vegetarian' },
] as const;

export const STORY_PILLARS = [
  {
    index: '01.',
    title: 'Small-batch coffee',
    description:
      'Single-estate Chikmagalur beans roasted medium-dark and poured to order for balanced warmth and aroma.',
  },
  {
    index: '02.',
    title: 'Unhurried atmosphere',
    description:
      'Generously spaced two-seater tables, sheer curtains, and soft music chosen so conversations never compete with noise.',
  },
  {
    index: '03.',
    title: 'Made for sharing',
    description:
      'Wood-fired pizzas, creamy pastas, and layered patisserie designed to sit comfortably at the centre of the table.',
  },
] as const;

export const MENU_CATEGORY_CARDS: MenuCategoryCard[] = [
  {
    id: 'coffee',
    title: 'Coffee & Beverages',
    tagline: 'Cold Coffee · Cappuccino · Latte',
    startingPrice: 99,
    image: CAFE_IMAGES.coffee,
    alt: 'Speckled ceramic latte cup with rosetta art beside a glass pour-over carafe on travertine stone',
  },
  {
    id: 'pizza',
    title: 'Pizza & Snacks',
    tagline: 'Margherita · Farmhouse · Garlic Bread',
    startingPrice: 149,
    image: CAFE_IMAGES.pizza,
    alt: 'Artisanal wood-fired sourdough Margherita pizza with fresh basil on carved oak board',
  },
  {
    id: 'pasta',
    title: 'Pasta & Italian',
    tagline: 'White Sauce · Red Sauce · Pink Sauce',
    startingPrice: 159,
    image: CAFE_IMAGES.pasta,
    alt: 'Creamy pink sauce penne pasta garnished with fresh basil leaves and parmesan in a matte cream ceramic bowl',
  },
  {
    id: 'desserts',
    title: 'Desserts & Cakes',
    tagline: 'Brownie · Chocolate Cake · Cheesecake',
    startingPrice: 99,
    image: CAFE_IMAGES.desserts,
    alt: 'Rich dark chocolate hazelnut layered cake slice with raspberry on matte stoneware plate',
  },
  {
    id: 'mocktails',
    title: 'Mocktails & Shakes',
    tagline: 'Oreo Shake · Mojito · Strawberry Shake',
    startingPrice: 119,
    image: CAFE_IMAGES.mocktails,
    alt: 'Strawberry mint mojito mocktail beside a thick creamy Oreo chocolate shake on a pale travertine café table',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'classic-cold-coffee',
    category: 'coffee',
    name: 'Classic Cold Coffee',
    description: 'Chilled espresso blended creamy with vanilla ice cream and a light cocoa dusting.',
    price: 99,
    note: 'House favourite',
  },
  {
    id: 'cappuccino',
    category: 'coffee',
    name: 'Artisan Cappuccino',
    description: 'Double shot of freshly pulled espresso crowned with dense, velvety steamed micro-foam.',
    price: 129,
  },
  {
    id: 'rose-cardamom-latte',
    category: 'coffee',
    name: 'Rose Cardamom Latte',
    description: 'Smooth latte infused with house rose petal reduction and crushed green cardamom.',
    price: 179,
    note: 'Signature',
  },
  {
    id: 'hazelnut-latte',
    category: 'coffee',
    name: 'Roasted Hazelnut Latte',
    description: 'Balanced espresso and silky milk sweetened subtly with toasted hazelnut syrup.',
    price: 169,
  },
  {
    id: 'garlic-bread',
    category: 'pizza',
    name: 'Cheese Garlic Bread',
    description: 'Warm toasted loaf brushed with roasted garlic herb butter and bubbling mozzarella.',
    price: 149,
    note: 'For sharing',
  },
  {
    id: 'margherita-pizza',
    category: 'pizza',
    name: 'Classic Margherita Pizza',
    description: 'Hand-stretched crust, San Marzano tomato sauce, fresh mozzarella, sweet basil, and olive oil.',
    price: 229,
    note: 'Bestseller',
  },
  {
    id: 'farmhouse-pizza',
    category: 'pizza',
    name: 'Farmhouse Garden Pizza',
    description: 'Bell peppers, sweet corn, roasted mushrooms, olives, and spiced onion over melted cheese.',
    price: 279,
  },
  {
    id: 'pull-apart-brioche',
    category: 'pizza',
    name: 'Pull-Apart Herb Garlic Brioche',
    description: 'Soft baked brioche stuffed with seasoned cream cheese, garlic butter, and parsley.',
    price: 189,
  },
  {
    id: 'red-sauce-penne',
    category: 'pasta',
    name: 'Arrabbiata Red Sauce Penne',
    description: 'Tangy slow-simmered tomato sauce with roasted garlic, chilli flakes, olives, and fresh basil.',
    price: 159,
  },
  {
    id: 'white-sauce-alfredo',
    category: 'pasta',
    name: 'Creamy White Sauce Alfredo',
    description: 'Silky herb cream sauce tossed with broccoli, sweet corn, bell peppers, and parmesan.',
    price: 189,
    note: 'Bestseller',
  },
  {
    id: 'pink-sauce-penne',
    category: 'pasta',
    name: 'Roasted Garlic Pink Sauce Pasta',
    description: 'Al dente penne finished in a velvety blend of tangy tomato sauce and herbed cream.',
    price: 199,
    note: 'House favourite',
  },
  {
    id: 'walnut-brownie',
    category: 'desserts',
    name: 'Warm Chocolate Brownie',
    description: 'Fudgy eggless dark chocolate brownie served warm with rich cocoa drizzle.',
    price: 99,
    note: 'Bestseller',
  },
  {
    id: 'chocolate-cake',
    category: 'desserts',
    name: 'Dark Chocolate Hazelnut Cake',
    description: 'Layered moist cocoa sponge with silky chocolate ganache and roasted hazelnut crunch.',
    price: 179,
  },
  {
    id: 'cheesecake',
    category: 'desserts',
    name: 'Baked Berry Cheesecake',
    description: 'Velvety vanilla cream cheesecake crowned with tangy house strawberry compote.',
    price: 219,
    note: 'For sharing',
  },
  {
    id: 'mint-mojito',
    category: 'mocktails',
    name: 'Classic Virgin Mojito',
    description: 'Crisp sparkling refresher muddled with fresh mint leaves, lime wedges, and raw cane sugar.',
    price: 119,
  },
  {
    id: 'strawberry-shake',
    category: 'mocktails',
    name: 'Fresh Strawberry Shake',
    description: 'Thick chilled milkshake blended with ripe strawberry crush and creamy vanilla scoop.',
    price: 149,
  },
  {
    id: 'oreo-shake',
    category: 'mocktails',
    name: 'Double Oreo Thick Shake',
    description: 'Rich chocolate cookie milkshake topped with whipped cream and crunchy Oreo crumbles.',
    price: 159,
    note: 'House favourite',
  },
];

export const DATE_EXPERIENCES: DateExperience[] = [
  {
    id: 'just-coffee',
    title: 'No package selected',
    subtitle: 'Casual visit or first catch-up',
    duration: 'Flexible seating',
    price: 0,
    includes: [
      'Reserved two-seater or group table',
      'Full à la carte café menu access',
      'Window or corner preference subject to availability',
    ],
  },
  {
    id: 'first-meeting',
    title: 'The First Meeting',
    subtitle: 'Easy conversation over coffee',
    duration: '90 minutes · For two',
    price: 899,
    includes: [
      'Quiet window booth prepared before arrival',
      'Any two signature coffees or chilled pour-overs',
      'One shared dessert slice from the patisserie',
    ],
  },
  {
    id: 'candlelight-evening',
    title: 'Candlelight Mulakat',
    subtitle: 'Golden hour into dusk',
    duration: '2 hours · For two',
    price: 1699,
    includes: [
      'Corner table styled with beeswax tapers & bud vase',
      'Two signature beverages & one wood-fired pizza',
      'Handwritten welcome card & shared chocolate torte',
    ],
  },
  {
    id: 'celebration-table',
    title: 'Anniversary & Celebration',
    subtitle: 'Birthdays, proposals, milestones',
    duration: '2.5 hours · For two',
    price: 2799,
    includes: [
      'Semi-private draped booth with fresh white florals',
      'Four-course tasting spread from coffee to dessert',
      'Personalised mini celebration cake with note',
    ],
  },
  {
    id: 'custom-date',
    title: 'Custom Date Experience',
    subtitle: 'Tailored to your celebration',
    duration: 'Custom timing · For two',
    price: 0,
    includes: [
      'Bespoke floral, cake, and seating arrangement',
      'Flexible menu and timing preferences',
      'Coordinated directly on WhatsApp',
    ],
  },
];

export const TIME_SLOTS = [
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
  '10:00 PM',
  '11:00 PM',
] as const;

export const SEATING_PREFERENCES = [
  'Quiet corner booth',
  'Window booth',
  'Candlelight table',
  'Any available table',
] as const;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatBookingDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function buildWhatsAppBookingMessage(reservation: Reservation): string {
  const experience =
    DATE_EXPERIENCES.find((exp) => exp.id === reservation.experienceId) ??
    DATE_EXPERIENCES[0];
  const packageLabel =
    experience.price > 0
      ? `${experience.title} — ${formatINR(experience.price)}`
      : experience.title;
  const formattedDate = formatBookingDate(reservation.date);
  const guestsLabel = `${reservation.guests} ${
    reservation.guests === 1 ? 'Guest' : 'Guests'
  }`;

  const noteLines: string[] = [];
  if (reservation.pairedItems.length > 0) {
    noteLines.push(`Menu Notes: ${reservation.pairedItems.join(', ')}`);
  }
  if (reservation.notes.trim()) {
    noteLines.push(reservation.notes.trim());
  }
  const specialRequest =
    noteLines.length > 0 ? noteLines.join('\n') : 'No special request';

  return [
    '❤️ EK MULAKAT - THE DATE CAFÉ ❤️',
    '',
    'New Table Booking Request',
    '',
    `👤 Customer Name: ${reservation.name}`,
    `📞 Phone Number: ${reservation.phone}`,
    '',
    `📅 Booking Date: ${formattedDate}`,
    `🕒 Booking Time: ${reservation.time}`,
    `👥 Guests: ${guestsLabel}`,
    '',
    `💝 Date Package: ${packageLabel}`,
    `🪑 Seating Preference: ${reservation.seating}`,
    '',
    '📝 Special Request:',
    specialRequest,
    '',
    'Thank you for choosing Ek Mulakat!',
    'Some meetings become beautiful memories. ❤️',
  ].join('\n');
}

export function buildWhatsAppBookingUrl(reservation: Reservation): string {
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildWhatsAppBookingMessage(reservation)
  )}`;
}
