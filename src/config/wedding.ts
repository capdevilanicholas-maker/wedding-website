export interface SeoConfig {
  title: string;
  description: string;
  ogImage: string;
}

export type SectionId =
  | 'story'
  | 'party'
  | 'schedule'
  | 'travel'
  | 'registry'
  | 'faq'
  | 'rsvp';

export interface SectionMeta {
  id: SectionId;
  label: string;
  enabled: boolean;
}

export interface NavigationItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface CalendarEventConfig {
  title: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
  filename: string;
}

export interface HeroConfig {
  eyebrow: string;
  headline: string;
  subheadline: string;
  intro: string;
  image: string;
  imageAlt: string;
  calendarCtaLabel: string;
  rsvpCtaLabel: string;
  calendarEvent: CalendarEventConfig;
}

export interface StoryEntry {
  id: string;
  date: string;
  title: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface WeddingPartyMember {
  id: string;
  name: string;
  role: string;
  side: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  location: string;
  address: string;
  description: string;
  dressCode: string;
}

export interface HotelBlock {
  id: string;
  name: string;
  distance: string;
  rateNote: string;
  bookingCode: string;
  bookingDeadline: string;
  url: string;
  description: string;
}

export interface AirportInfo {
  code: string;
  name: string;
  driveTime: string;
  notes: string;
}

export interface TransitTip {
  title: string;
  description: string;
}

export interface RegistryItem {
  id: string;
  name: string;
  category: string;
  description: string;
  ctaLabel: string;
  url: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface MenuCourse {
  label: string;
  title: string;
  description: string;
}

export interface DrinkItem {
  name: string;
  description: string;
}

export interface RsvpConfig {
  eyebrow: string;
  heading: string;
  intro: string;
  deadline: string;
  maxGuests: number;
  attendingLabel: string;
  decliningLabel: string;
  dietaryPlaceholder: string;
  songPlaceholder: string;
  submitLabel: string;
  submittingLabel: string;
  successTitle: string;
  successMessage: string;
  declineSuccessMessage: string;
}

export interface PasswordGateConfig {
  eyebrow: string;
  heading: string;
  subtitle: string;
  inputLabel: string;
  inputPlaceholder: string;
  submitLabel: string;
  errorMessage: string;
  storageKey: string;
  hint: string;
}

export interface WeddingConfig {
  couple: {
    partnerOne: string;
    partnerTwo: string;
    displayNames: string;
    monogram: string;
  };
  weddingDate: {
    iso: string;
    display: string;
    dayOfWeek: string;
  };
  venue: {
    name: string;
    city: string;
    fullLocation: string;
  };
  contactEmail: string;
  seo: SeoConfig;
  sections: SectionMeta[];
  navigation: NavigationItem[];
  hero: HeroConfig;
  ourStory: {
    eyebrow: string;
    heading: string;
    intro: string;
    entries: StoryEntry[];
  };
  weddingParty: {
    eyebrow: string;
    heading: string;
    intro: string;
    members: WeddingPartyMember[];
  };
  schedule: {
    eyebrow: string;
    heading: string;
    intro: string;
    events: ScheduleEvent[];
  };
  travel: {
    eyebrow: string;
    heading: string;
    intro: string;
    hotels: HotelBlock[];
    airports: AirportInfo[];
    transitTips: TransitTip[];
  };
  registry: {
    eyebrow: string;
    heading: string;
    intro: string;
    note: string;
    items: RegistryItem[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: FaqItem[];
    menu: {
      eyebrow: string;
      heading: string;
      subheading: string;
      courses: MenuCourse[];
      drinksHeading: string;
      drinks: DrinkItem[];
      dietaryNote: string;
    };
  };
  rsvp: RsvpConfig;
  passwordGate: PasswordGateConfig;
  footer: {
    note: string;
    backToTopLabel: string;
    lockSiteLabel: string;
  };
}

const sections: SectionMeta[] = [
  { id: 'story', label: 'Our Story', enabled: true },
  { id: 'party', label: 'Wedding Party', enabled: true },
  { id: 'schedule', label: 'Schedule', enabled: true },
  { id: 'travel', label: 'Travel', enabled: true },
  { id: 'registry', label: 'Registry', enabled: true },
  { id: 'faq', label: 'FAQ & Menu', enabled: true },
  { id: 'rsvp', label: 'RSVP', enabled: true },
];

const navigation: NavigationItem[] = sections
  .filter((section) => section.enabled)
  .map((section) => ({
    id: section.id,
    label: section.label,
    href: `#${section.id}`,
  }));

export const weddingConfig: WeddingConfig = {
  couple: {
    partnerOne: 'Clara Bennett',
    partnerTwo: 'Julian Mercer',
    displayNames: 'Clara & Julian',
    monogram: 'C&J',
  },
  weddingDate: {
    iso: '2027-10-16',
    display: 'October 16, 2027',
    dayOfWeek: 'Saturday',
  },
  venue: {
    name: 'Sunstone Estate Gardens',
    city: 'St. Helena, California',
    fullLocation: 'Sunstone Estate Gardens — St. Helena, CA',
  },
  contactEmail: 'hello@claraandjulian.example',
  seo: {
    title: 'Clara & Julian — October 16, 2027 | St. Helena, CA',
    description:
      'Join Clara Bennett and Julian Mercer as they celebrate their marriage on October 16, 2027 in St. Helena, California.',
    ogImage: '/images/hero-placeholder.svg',
  },
  sections,
  navigation,
  hero: {
    eyebrow: 'Together With Their Families',
    headline: 'Clara & Julian',
    subheadline: 'Saturday, October 16, 2027 · St. Helena, California',
    intro:
      'We are overjoyed to invite our dearest family and friends to gather beneath the autumn oaks in Napa Valley for an evening of vows, candlelit dining, and dancing.',
    image: '/images/hero-placeholder.svg',
    imageAlt: 'Illustrated autumn hillside view of Sunstone Estate Gardens',
    calendarCtaLabel: 'Add to Calendar',
    rsvpCtaLabel: 'Kindly RSVP',
    calendarEvent: {
      title: 'Clara & Julian — Wedding Celebration',
      description:
        'Ceremony, cocktail hour, and reception celebrating Clara Bennett and Julian Mercer. Black-tie optional.',
      location: 'Sunstone Estate Gardens, 1420 Meadowood Lane, St. Helena, CA 94574',
      startIso: '2027-10-16T16:00:00-07:00',
      endIso: '2027-10-16T23:00:00-07:00',
      filename: 'clara-and-julian-wedding.ics',
    },
  },
  ourStory: {
    eyebrow: 'The Beginning',
    heading: 'Our Story',
    intro:
      'From a rainy San Francisco bookshop to an unforgettable coastal trail, a few of the chapters that brought us here.',
    entries: [
      {
        id: 'first-met',
        date: 'November 2022',
        title: 'A Rainy Evening at Green Apple Books',
        location: 'San Francisco, CA',
        description:
          'Both reaching for the last architecture monograph on a Friday evening turned into two hours of conversation over cortados down the street on Clement.',
        image: '/images/story-placeholder.svg',
        imageAlt: 'Editorial placeholder illustration for the first meeting milestone',
      },
      {
        id: 'first-trip',
        date: 'June 2023',
        title: 'Foggy Mornings in Mendocino',
        location: 'Mendocino Coast, CA',
        description:
          'Our first weekend road trip up Highway 1 taught us we share an equal devotion to coastal hikes, bakery detours, and forgetting to pack umbrellas.',
        image: '/images/story-placeholder.svg',
        imageAlt: 'Editorial placeholder illustration for the Mendocino road trip milestone',
      },
      {
        id: 'new-home',
        date: 'September 2024',
        title: 'Moving In Together',
        location: 'Oakland, CA',
        description:
          'Boxes of records, terracotta planters, and a sunny kitchen window where Sunday sourdough experiments quickly became our favorite ritual.',
        image: '/images/story-placeholder.svg',
        imageAlt: 'Editorial placeholder illustration for moving in together',
      },
      {
        id: 'proposal',
        date: 'May 2026',
        title: 'The Proposal at Cypress Grove',
        location: 'Point Reyes, CA',
        description:
          'Just before sunset overlooking Tomales Bay, Julian pulled out a vintage ring box—and Clara said yes before he even finished asking.',
        image: '/images/story-placeholder.svg',
        imageAlt: 'Editorial placeholder illustration for the Point Reyes proposal',
      },
    ],
  },
  weddingParty: {
    eyebrow: 'By Our Side',
    heading: 'The Wedding Party',
    intro:
      'The siblings and lifelong friends who have cheered us on from the very beginning.',
    members: [
      {
        id: 'elena-bennett',
        name: 'Elena Bennett',
        role: 'Maid of Honor',
        side: "Clara's Sister",
        bio: 'Pediatric nurse, ceramicist, and the person who taught Clara how to pack light and laugh through every detour.',
        image: '/images/party-placeholder.svg',
        imageAlt: 'Portrait placeholder for Elena Bennett',
      },
      {
        id: 'marcus-mercer',
        name: 'Marcus Mercer',
        role: 'Best Man',
        side: "Julian's Brother",
        bio: 'Structural engineer and tireless trivia partner who still claims victory in every childhood board game.',
        image: '/images/party-placeholder.svg',
        imageAlt: 'Portrait placeholder for Marcus Mercer',
      },
      {
        id: 'maya-lin',
        name: 'Maya Lin-Park',
        role: 'Bridesmaid',
        side: 'College Roommate',
        bio: 'Architect and culinary adventurer who has been Clara’s confidante since freshman studio nights in Berkeley.',
        image: '/images/party-placeholder.svg',
        imageAlt: 'Portrait placeholder for Maya Lin-Park',
      },
      {
        id: 'devon-callahan',
        name: 'Devon Callahan',
        role: 'Groomsman',
        side: 'Lifelong Friend',
        bio: 'Music producer and avid cyclist who introduced Julian to espresso tonics and vinyl crate-digging.',
        image: '/images/party-placeholder.svg',
        imageAlt: 'Portrait placeholder for Devon Callahan',
      },
      {
        id: 'sophie-delgado',
        name: 'Sophie Delgado',
        role: 'Bridesmaid',
        side: 'Design Colleague',
        bio: 'Bookbinder, weekend gardener, and the mastermind behind countless memorable dinner parties in Oakland.',
        image: '/images/party-placeholder.svg',
        imageAlt: 'Portrait placeholder for Sophie Delgado',
      },
      {
        id: 'noah-kim',
        name: 'Noah Kim',
        role: 'Groomsman',
        side: 'College Friend',
        bio: 'Urban planner and amateur pizzaiolo whose backyard wood-fired pies have hosted our favorite summer nights.',
        image: '/images/party-placeholder.svg',
        imageAlt: 'Portrait placeholder for Noah Kim',
      },
    ],
  },
  schedule: {
    eyebrow: 'The Celebration',
    heading: 'Weekend Schedule',
    intro:
      'All Saturday festivities take place outdoors and inside the historic stone courtyard at Sunstone Estate Gardens.',
    events: [
      {
        id: 'ceremony',
        time: '4:00 PM — 4:45 PM',
        title: 'The Ceremony',
        location: 'Olive Grove Terrace',
        address: 'Sunstone Estate Gardens · North Lawn',
        description:
          'Guests are invited to arrive from 3:30 PM for chilled citrus water and string quartet preludes before the processional begins promptly at four.',
        dressCode: 'Black-Tie Optional',
      },
      {
        id: 'cocktail-hour',
        time: '4:45 PM — 6:00 PM',
        title: 'Cocktail Hour',
        location: 'The Limestone Courtyard',
        address: 'Sunstone Estate Gardens · Central Fountain',
        description:
          'Seasonal small bites, estate wines, and signature aperitifs beneath the olive trees as golden hour settles over the valley.',
        dressCode: 'Garden-Friendly Footwear',
      },
      {
        id: 'reception',
        time: '6:00 PM — 11:00 PM',
        title: 'Dinner & Reception',
        location: 'The Vineyard Pavilion',
        address: 'Sunstone Estate Gardens · Glass Conservatory',
        description:
          'A long-table harvest dinner followed by heartfelt toasts, espresso martinis, and live vinyl & band sets under the stars.',
        dressCode: 'Evening Attire · Shawls Suggested',
      },
    ],
  },

  travel: {
    eyebrow: 'Getting Here',
    heading: 'Travel & Accommodations',
    intro:
      'October is harvest season in Napa Valley—we warmly encourage reserving your room early.',
    hotels: [
      {
        id: 'meadowlark-inn',
        name: 'The Meadowlark Inn',
        distance: '6 minutes from venue',
        rateNote: '$310 / night · Group Block',
        bookingCode: 'BENNETTMERCER27',
        bookingDeadline: 'Reserve by August 25, 2027',
        url: 'https://example.com/meadowlark-inn',
        description:
          'Quiet boutique rooms surrounded by redwood groves, with complimentary morning pastries and shuttle pickup for the wedding.',
      },
      {
        id: 'harvest-house',
        name: 'Harvest House St. Helena',
        distance: '8 minutes from venue',
        rateNote: '$265 / night · Group Block',
        bookingCode: 'CJ2027',
        bookingDeadline: 'Reserve by September 1, 2027',
        url: 'https://example.com/harvest-house',
        description:
          'Walkable to Main Street cafes and tasting rooms, featuring heated pools and spacious garden suites.',
      },
    ],
    airports: [
      {
        code: 'SFO',
        name: 'San Francisco International Airport',
        driveTime: 'Approx. 1 hr 40 min drive',
        notes: 'Broadest flight selection; scenic drive across the Golden Gate Bridge and Marin.',
      },
      {
        code: 'OAK',
        name: 'Oakland International Airport',
        driveTime: 'Approx. 1 hr 25 min drive',
        notes: 'Easy East Bay highway access up I-80 and Highway 29 into St. Helena.',
      },
      {
        code: 'STS',
        name: 'Charles M. Schulz–Sonoma County Airport',
        driveTime: 'Approx. 50 min drive',
        notes: 'Smaller regional hub with direct West Coast flights and minimal traffic.',
      },
    ],
    transitTips: [
      {
        title: 'Complimentary Shuttles',
        description:
          'Motorcoaches will depart The Meadowlark Inn and Harvest House at 3:10 PM and run continuous return loops from 9:30 PM until 11:15 PM.',
      },
      {
        title: 'Parking & Rideshare',
        description:
          'Complimentary valet parking is available at the estate gate. Rideshare availability can be limited late at night in St. Helena, so we recommend the shuttle.',
      },
    ],
  },
  registry: {
    eyebrow: 'With Gratitude',
    heading: 'Registry',
    intro:
      'Your presence in St. Helena is truly the greatest gift we could ask for. For those who have inquired, we have curated a few meaningful wishlists below.',
    note: 'Gifts shipped directly to our home in Oakland are greatly appreciated so we can travel lightly after the weekend.',
    items: [
      {
        id: 'zola',
        name: 'Zola Registry',
        category: 'Home & Entertaining',
        description:
          'Heirloom cookware, linen table settings, and hosting essentials for Sunday dinners with friends.',
        ctaLabel: 'View on Zola',
        url: 'https://www.zola.com',
      },
      {
        id: 'crate-and-barrel',
        name: 'Crate & Barrel',
        category: 'Kitchen & Living',
        description:
          'Everyday stoneware, glassware, and timeless pieces we will cherish in our kitchen for years to come.',
        ctaLabel: 'View on Crate & Barrel',
        url: 'https://www.crateandbarrel.com',
      },
      {
        id: 'honeymoon-fund',
        name: 'Kyoto & Hokkaido Honeymoon Fund',
        category: 'Experiences',
        description:
          'Contribute toward ryokan stays, scenic rail passes, ceramic workshops, and unforgettable meals in Japan.',
        ctaLabel: 'Contribute to Honeymoon',
        url: 'https://www.zola.com',
      },
    ],
  },

  faq: {
    eyebrow: 'Details & Dining',
    heading: 'Frequently Asked Questions',
    intro:
      'Everything you need to feel comfortable and prepared for an autumn evening in the valley.',
    items: [
      {
        id: 'dress-code',
        question: 'What is the dress code?',
        answer:
          'Black-tie optional. Floor-length or midi gowns, dressy separates, and dark suits or tuxedos are all wonderful. As the ceremony and cocktail hour take place on packed gravel and lawn, we encourage block heels, wedges, or flats.',
      },
      {
        id: 'weather',
        question: 'What is the weather like in St. Helena in mid-October?',
        answer:
          'Expect warm, sun-drenched afternoons around 72°F (22°C) followed by crisp evenings dipping into the low 50s°F (11°C). Patio heaters and cozy wool throws will be ready after sunset, though a wrap or jacket is strongly recommended.',
      },
      {
        id: 'children',
        question: 'Are children invited?',
        answer:
          'While we adore your little ones, our ceremony and reception will be an adults-only celebration. Nursing infants are always welcome—please reach out if you would like help coordinating local sitter recommendations.',
      },
      {
        id: 'plus-ones',
        question: 'Can I bring a guest?',
        answer:
          'Due to venue capacity, we are only able to accommodate guests formally named on your invitation. Your RSVP party limit is noted when you reply below.',
      },
      {
        id: 'unplugged',
        question: 'May we take photos during the ceremony?',
        answer:
          'We kindly ask for an unplugged ceremony—please keep phones and cameras tucked away until cocktail hour so everyone can be fully present. Our photographers will share the full gallery shortly after the wedding!',
      },
    ],
    menu: {
      eyebrow: 'Autumn Harvest Table',
      heading: 'Menu & Drinks',
      subheading:
        'A family-style seasonal dinner sourced from Sonoma and Napa farms, served alongside local vintages.',
      courses: [
        {
          label: 'Passed & Stationary Bites',
          title: 'Cocktail Hour',
          description:
            'Heirloom fig & Humboldt Fog tartlets, Dungeness crab crostini with Meyer lemon, and blistered Padrón peppers with sea salt.',
        },
        {
          label: 'First Course',
          title: 'Little Gem & Roasted Pear Salad',
          description:
            'Candied walnuts, shaved fennel, aged sheep’s milk pecorino, and champagne-shallot vinaigrette with warm sourdough.',
        },
        {
          label: 'Shared Mains',
          title: 'Herb-Crusted Sea Bass & Braised Short Rib',
          description:
            'Served alongside wild mushroom risotto (vegetarian/vegan main), charred broccolini with preserved lemon, and rosemary fingerling potatoes.',
        },
        {
          label: 'Sweet Finish',
          title: 'Olive Oil & Honey Cake',
          description:
            'Layered with whipped mascarpone, poached autumn figs, and late-evening espresso service.',
        },
      ],
      drinksHeading: 'From the Bar',
      drinks: [
        {
          name: 'The St. Helena Spritz',
          description: 'Dry sparkling rosé, blood orange aperitivo, rosemary sprig.',
        },
        {
          name: 'Orchard Old Fashioned',
          description: 'Small-batch bourbon, spiced pear reduction, walnut bitters.',
        },
        {
          name: 'Garden Tonic (Zero-Proof)',
          description: 'Botanical non-alcoholic spirit, Meyer lemon, cucumber, tonic.',
        },
        {
          name: 'Estate Wines & Craft Beer',
          description: 'Curated Napa Valley Sauvignon Blanc, Carneros Pinot Noir, and local pilsner.',
        },
      ],
      dietaryNote:
        'All courses can be prepared gluten-free, dairy-free, vegetarian, or vegan—simply note any allergies in your RSVP.',
    },
  },
  rsvp: {
    eyebrow: 'Kindly Reply',
    heading: 'RSVP',
    intro:
      'Please let us know whether you will be able to join us by September 1, 2027.',
    deadline: 'September 1, 2027',
    maxGuests: 4,
    attendingLabel: "Yes, can't wait",
    decliningLabel: 'Regretfully decline',
    dietaryPlaceholder: 'Allergies, vegan/vegetarian preferences, or accessibility needs',
    songPlaceholder: 'One track guaranteed to bring you to the dance floor',
    submitLabel: 'Send RSVP',
    submittingLabel: 'Sending your reply...',
    successTitle: 'Thank you for your reply',
    successMessage:
      'Your RSVP has been recorded. We cannot wait to celebrate with you in St. Helena!',
    declineSuccessMessage:
      'Thank you for letting us know. We will miss having you there and will raise a glass in your honor.',
  },
  passwordGate: {
    eyebrow: 'Private Guest Invitation',
    heading: 'Clara & Julian',
    subtitle: 'October 16, 2027 · St. Helena, California',
    inputLabel: 'Enter Event Password',
    inputPlaceholder: 'Guest password',
    submitLabel: 'Enter Celebration',
    errorMessage:
      'That password does not match our guest invitation. Please check your invite and try again.',
    storageKey: 'wedding_site_unlocked_v1',
    hint: 'Hint: Included on your save-the-date card (default demo password: wedding2027).',
  },
  footer: {
    note: 'Crafted with love for our favorite people.',
    backToTopLabel: 'Back to Top',
    lockSiteLabel: 'Lock Site',
  },
};


