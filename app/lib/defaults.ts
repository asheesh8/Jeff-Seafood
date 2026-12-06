// The single source of truth for every editable string and image on the site.
//
// These values are what the site rendered before the admin panel existed.
// Anything the owners save in /admin is layered on top of this map at render
// time, so an empty (or unconfigured) store still produces the finished site.

export type FieldType = 'text' | 'textarea' | 'lines' | 'image' | 'toggle' | 'rows';

export type FieldDef = {
  key: string;
  label: string;
  type: FieldType;
  help?: string;
  /** For `image` fields: the key holding the photo's description for screen readers. */
  altKey?: string;
  /** For `rows` fields: one label per column. Saved as `a | b | c` lines. */
  columns?: string[];
  /** For `rows` fields: what the "add" button says, e.g. "Add a year". */
  addLabel?: string;
  /**
   * Saving this field empty really means empty (hide it), instead of falling
   * back to the original wording.
   */
  optional?: boolean;
};

export type GroupDef = {
  id: string;
  label: string;
  /** Short line shown on the dashboard tile. */
  summary: string;
  blurb: string;
  /** Where on the public site this section shows, for the "see it" link. */
  anchor: string;
  /** Sidebar grouping. */
  area: 'weekly' | 'home' | 'other';
  fields: FieldDef[];
};

/**
 * Everything on the site the restaurant can change, in the order it appears.
 * Each group becomes one screen in /admin; add a field here and it appears in
 * the panel automatically.
 */
export const CONTENT_GROUPS: GroupDef[] = [
  {
    id: 'announcement',
    label: 'Notice at the top',
    summary: 'A message across the top of every page',
    blurb:
      'A short message shown across the very top of every page. Use it for a holiday closing, a private event, or a special. Switch it off when there is nothing to say.',
    anchor: '/',
    area: 'weekly',
    fields: [
      { key: 'announcement.enabled', label: 'Show the notice on the website', type: 'toggle' },
      { key: 'announcement.text', optional: true, label: 'Message', type: 'text', help: 'One short sentence, for example: “Closed Thursday, July 4th. Happy Independence Day!”' },
      { key: 'announcement.link_label', optional: true, label: 'Button words (optional)', type: 'text', help: 'Leave this and the next box empty if you don’t need a button.' },
      { key: 'announcement.link_url', optional: true, label: 'Button web address (optional)', type: 'text' },
    ],
  },
  {
    id: 'hours',
    label: 'Opening hours',
    summary: 'Days and times you are open',
    blurb: 'Change your hours here and they update everywhere on the website, including the top of the home page.',
    anchor: '/#visit',
    area: 'weekly',
    fields: [
      { key: 'visit.hours_open_days', label: 'Days you are open', type: 'text', help: 'For example: Tuesday—Saturday' },
      { key: 'visit.hours_open_times', label: 'Times you are open', type: 'text', help: 'For example: 11:00 AM—8:30 PM' },
      { key: 'visit.hours_extra', optional: true, label: 'Extra notes about hours', type: 'lines', help: 'One note per line. For example: Lounge 4:00 PM—close' },
      { key: 'visit.hours_closed_days', label: 'Days you are closed', type: 'text', help: 'For example: Sunday & Monday' },
      { key: 'visit.hours_closed_note', label: 'Word shown under the closed days', type: 'text', help: 'Usually just “Closed”.' },
    ],
  },
  {
    id: 'contact',
    label: 'Phone, address & links',
    summary: 'Phone number, address, Facebook and more',
    blurb: 'How guests reach you. The phone number is used on every “Call” and “Reserve” button.',
    anchor: '/#visit',
    area: 'weekly',
    fields: [
      { key: 'site.phone_display', label: 'Phone number', type: 'text', help: 'Type it the way it should look, for example (802) 524-6135. Every call button uses it.' },
      { key: 'visit.address', label: 'Address', type: 'lines', help: 'One line per line of the address.' },
      { key: 'visit.reservations_note', label: 'Reservations note', type: 'textarea' },
      { key: 'site.maps_url', label: '“Directions” web address (Google Maps)', type: 'text' },
      { key: 'site.contact_url', label: '“Contact us” web address', type: 'text' },
      { key: 'site.facebook_url', optional: true, label: 'Facebook page address', type: 'text' },
      { key: 'site.instagram_url', optional: true, label: 'Instagram page address', type: 'text' },
      { key: 'site.tripadvisor_url', optional: true, label: 'Tripadvisor page address', type: 'text' },
    ],
  },
  {
    id: 'hero',
    label: 'Top of the home page',
    summary: 'The big photo and headline people see first',
    blurb: 'The first thing visitors see: the large photo, the headline, and the welcome line underneath.',
    anchor: '/',
    area: 'home',
    fields: [
      { key: 'hero.image', label: 'Big background photo', type: 'image', help: 'A wide (landscape) photo works best.' },
      { key: 'hero.eyebrow', optional: true, label: 'Small line above the headline', type: 'text' },
      { key: 'hero.title', label: 'Headline', type: 'lines', help: 'Press Enter to start a new line.' },
      { key: 'hero.intro', label: 'Sentence under the headline', type: 'textarea' },
      { key: 'hero.cta_label', label: 'Button words', type: 'text' },
      { key: 'hero.location', optional: true, label: 'Address line in the corner', type: 'text' },
    ],
  },
  {
    id: 'welcome',
    label: 'Welcome',
    summary: 'The introduction just below the top photo',
    blurb: 'The short introduction right after the big photo.',
    anchor: '/#welcome',
    area: 'home',
    fields: [
      { key: 'welcome.eyebrow', label: 'Small line above the heading', type: 'text' },
      { key: 'welcome.heading', label: 'Heading', type: 'lines', help: 'Press Enter to start a new line.' },
      { key: 'welcome.body', label: 'Paragraph', type: 'textarea' },
      { key: 'welcome.link_label', label: 'Link words', type: 'text' },
      { key: 'welcome.proof', optional: true, label: 'Three quick facts', type: 'rows', columns: ['Big word', 'Small words'], addLabel: 'Add a fact' },
    ],
  },
  {
    id: 'menus-text',
    label: 'Menu section wording',
    summary: 'Heading, paragraph and food photo beside the menus',
    blurb: 'The words and photo around the list of menus. To change the menus themselves and their prices, use “Menus & prices”.',
    anchor: '/#menus',
    area: 'home',
    fields: [
      { key: 'menus.eyebrow', label: 'Small line above the heading', type: 'text' },
      { key: 'menus.heading', label: 'Heading', type: 'lines', help: 'Press Enter to start a new line.' },
      { key: 'menus.body', label: 'Paragraph', type: 'textarea' },
      { key: 'menus.note', optional: true, label: 'Small note', type: 'textarea' },
      { key: 'menus.image', label: 'Food photo', type: 'image', altKey: 'menus.image_alt', help: 'A tall (portrait) photo works best.' },
      { key: 'menus.caption_label', optional: true, label: 'Photo caption — small line', type: 'text' },
      { key: 'menus.caption_text', optional: true, label: 'Photo caption — sentence', type: 'text' },
      { key: 'menus.button_label', label: 'Button under the photo — words', type: 'text' },
      { key: 'site.menus_url', label: 'Button under the photo — web address', type: 'text', optional: true, help: 'Where the button goes. Leave it empty to hide the button.' },
    ],
  },
  {
    id: 'story',
    label: 'Our story',
    summary: 'The history of the restaurant and its timeline',
    blurb: 'The history section with the storefront photo and the timeline of years.',
    anchor: '/#story',
    area: 'home',
    fields: [
      { key: 'story.image', label: 'Photo', type: 'image', altKey: 'story.image_alt' },
      { key: 'story.stamp', optional: true, label: 'Words on the photo badge', type: 'lines' },
      { key: 'story.eyebrow', label: 'Small line above the heading', type: 'text' },
      { key: 'story.heading', label: 'Heading', type: 'lines' },
      { key: 'story.lede', label: 'First paragraph (larger)', type: 'textarea' },
      { key: 'story.body', label: 'Second paragraph', type: 'textarea' },
      { key: 'story.timeline', optional: true, label: 'Timeline', type: 'rows', columns: ['Year', 'What happened'], addLabel: 'Add a year' },
    ],
  },
  {
    id: 'gather',
    label: 'Parties & catering',
    summary: 'The Lounge, group dining and catering',
    blurb: 'The large photo section about private parties, group dining and catering.',
    anchor: '/#spaces',
    area: 'home',
    fields: [
      { key: 'gather.image', label: 'Big background photo', type: 'image', altKey: 'gather.image_alt' },
      { key: 'gather.eyebrow', label: 'Small line above the heading', type: 'text' },
      { key: 'gather.heading', label: 'Heading', type: 'lines' },
      { key: 'gather.body', label: 'Paragraph', type: 'textarea' },
      { key: 'gather.cta_label', label: 'Button words', type: 'text', help: 'The button calls the restaurant phone.' },
    ],
  },
  {
    id: 'spaces',
    label: 'Restaurant photos',
    summary: 'The three photos of the dining room, food and Lounge',
    blurb: 'The “Inside Jeff’s” section with three photos and their captions.',
    anchor: '/#spaces',
    area: 'home',
    fields: [
      { key: 'spaces.eyebrow', label: 'Small line above the heading', type: 'text' },
      { key: 'spaces.heading', label: 'Heading', type: 'lines' },
      { key: 'spaces.body', label: 'Paragraph', type: 'textarea' },
      { key: 'spaces.one_image', label: 'First photo (the large one)', type: 'image', altKey: 'spaces.one_alt' },
      { key: 'spaces.one_caption', label: 'First photo caption', type: 'text' },
      { key: 'spaces.two_image', label: 'Second photo', type: 'image', altKey: 'spaces.two_alt' },
      { key: 'spaces.two_caption', label: 'Second photo caption', type: 'text' },
      { key: 'spaces.three_image', label: 'Third photo', type: 'image', altKey: 'spaces.three_alt' },
      { key: 'spaces.three_caption', label: 'Third photo caption', type: 'text' },
    ],
  },
  {
    id: 'awards',
    label: 'Awards & reviews',
    summary: 'VermontBiz awards and review links',
    blurb: 'The awards list and the “Stay connected” links near the bottom of the home page.',
    anchor: '/#recognition',
    area: 'home',
    fields: [
      { key: 'awards.heading', label: 'Heading', type: 'text' },
      { key: 'awards.body', label: 'Paragraph', type: 'textarea' },
      { key: 'awards.list', optional: true, label: 'Awards', type: 'rows', columns: ['Award name', 'Winning years', 'Link words', 'Link web address'], addLabel: 'Add an award' },
    ],
  },
  {
    id: 'jobs-page',
    label: 'Jobs page wording',
    summary: 'Heading and photo on the Jobs page',
    blurb: 'The words and photo at the top of the Jobs page. To add or remove positions, use “Job openings”.',
    anchor: '/jobs',
    area: 'other',
    fields: [
      { key: 'jobs.application_email', label: 'Email address that receives job applications', type: 'text' },
      { key: 'jobs.heading', label: 'Heading', type: 'lines' },
      { key: 'jobs.intro', label: 'Sentence under the heading', type: 'textarea' },
      { key: 'jobs.image', label: 'Photo', type: 'image', altKey: 'jobs.image_alt' },
      { key: 'jobs.image_caption', optional: true, label: 'Photo caption', type: 'text' },
      { key: 'jobs.openings_note', optional: true, label: 'Note above the openings', type: 'textarea', help: 'For example, benefits and the days you are closed.' },
      { key: 'jobs.empty_note', label: 'Message when there are no openings', type: 'textarea' },
    ],
  },
  {
    id: 'footer',
    label: 'Name & bottom of page',
    summary: 'Restaurant name, footer and Google description',
    blurb: 'The restaurant name, the bottom of every page, and the description Google shows in search results.',
    anchor: '/#visit',
    area: 'other',
    fields: [
      { key: 'site.name', label: 'Restaurant name', type: 'text' },
      { key: 'site.wordmark_lead', label: 'Name in the top-left corner — large word', type: 'text' },
      { key: 'site.wordmark_small', label: 'Name in the top-left corner — small word', type: 'text' },
      { key: 'site.footer_tagline', label: 'Sentence beside the logo at the bottom', type: 'textarea' },
      { key: 'site.footer_note', optional: true, label: 'Small note at the very bottom', type: 'text' },
      { key: 'site.seo_description', label: 'Description for Google', type: 'textarea', help: 'One or two sentences. Google may show this under your name in search results.' },
    ],
  },
];

export const DEFAULT_CONTENT: Record<string, string> = {
  'announcement.enabled': 'false',
  'announcement.text': '',
  'announcement.link_label': '',
  'announcement.link_url': '',

  'hero.image': '/media/dining-room.jpg',
  'hero.eyebrow': 'From the coast to Taylor Park',
  'hero.title': 'Ocean fresh.\nVermont rooted.',
  'hero.intro':
    'Fresh seafood, steaks, pasta, and local ingredients—served in the heart of historic downtown Saint Albans.',
  'hero.cta_label': 'Explore the menus',
  'hero.location': '65 North Main · Saint Albans, Vermont',

  'welcome.eyebrow': 'A Saint Albans institution',
  'welcome.heading': 'A welcoming table,\nset for every palate.',
  'welcome.body':
    'What began as a roadside seafood truck grew into a downtown gathering place known for fresh catch, warm service, and an easygoing dining room beside Taylor Park.',
  'welcome.link_label': 'Meet Jeff’s',
  'welcome.proof': '1979 | The story begins\nLocal | Farms & vendors\nLunch | Through dinner',

  'menus.eyebrow': 'Lunch, dinner & the lounge',
  'menus.heading': 'Come hungry.\nChoose slowly.',
  'menus.body':
    'Seafood may lead the menu, but it is only the beginning. Jeff’s serves steaks, chicken, pasta, salads, and nightly specials, with local ingredients whenever possible.',
  'menus.note':
    'View the current lunch and dinner menus online. Selections and prices may change; call for nightly specials.',
  'menus.image': '/media/shrimp-scampi.jpg',
  'menus.image_alt': 'Shrimp scampi served over pasta at Jeff’s Seafood.',
  'menus.caption_label': 'From the kitchen',
  'menus.caption_text': 'Fresh seafood and familiar favorites, prepared to order.',

  'menus.button_label': 'View lunch & dinner menus',

  'story.image': '/media/restaurant-exterior.jpg',
  'story.image_alt': 'Jeff’s restaurant storefront on North Main Street in downtown Saint Albans.',
  'story.stamp': 'Downtown\nSaint Albans',
  'story.eyebrow': 'Since the first fresh catch',
  'story.heading': 'From a roadside truck to a downtown landmark.',
  'story.lede':
    'Jeff’s began in 1979 as a seafood truck selling fresh catch three times a week. Demand led to a market and deli, then to the restaurant at 65 North Main Street in 1989.',
  'story.body':
    'James and Kelli Jehle, who joined the Jeff’s team in 2018, purchased the restaurant in 2025. They carry its next chapter forward after Katie Walsh’s decade of ownership, keeping the focus on thoughtful food and warm local service.',
  'story.timeline':
    '1979 | Roadside seafood truck\n1989 | Restaurant opens here\n2015 | Katie takes the helm\n2025 | James & Kelli take the helm',

  'gather.image': '/media/lounge.jpg',
  'gather.image_alt': 'The brick-walled Lounge at Jeff’s with its bar and gathering tables.',
  'gather.eyebrow': 'Gather at Jeff’s',
  'gather.heading': 'Dinner for two.\nA room for fourteen.\nOr the whole affair.',
  'gather.body':
    'The Lounge, group dining, and full-service catering give every kind of gathering a place at the table—from a simple luncheon to a special celebration.',
  'gather.cta_label': 'Plan it with us',

  'spaces.eyebrow': 'Inside Jeff’s',
  'spaces.heading': 'A room for the\nway you’re dining.',
  'spaces.body':
    'Lunch near the windows. Dinner beneath warm lights. A cocktail against old brick. Jeff’s can feel easygoing or occasion-worthy—often at the same table.',
  'spaces.one_image': '/media/dining-room.jpg',
  'spaces.one_caption': 'Main dining room',
  'spaces.one_alt': 'The warm main dining room with wooden booths and tables.',
  'spaces.two_image': '/media/shrimp-scampi.jpg',
  'spaces.two_caption': 'From the kitchen',
  'spaces.two_alt': 'Shrimp scampi served over pasta.',
  'spaces.three_image': '/media/lounge.jpg',
  'spaces.three_caption': 'The Lounge',
  'spaces.three_alt': 'The Lounge at Jeff’s, framed by historic brick walls.',

  'awards.heading': 'Recognized in Vermont. Recommended by travelers.',
  'awards.body':
    'VermontBiz readers have recognized Jeff’s for business lunches, dinners, and gatherings across Franklin, Grand Isle, and Addison counties.',
  'awards.list': [
    'Best Restaurant for Business Lunch | 2017, 2018, 2019, 2020, 2022, 2024, 2025 | View 2025 winners | https://vermontbiz.com/news/2025/may/26/2025-bob-awards-best-business',
    'Best Restaurant for Business Dinner | 2018, 2019, 2021, 2023, 2024, 2026 | View 2026 winners | https://vermontbiz.com/news/2026/may/18/2026-best-business-vermont-recipients-announced',
    'Best Small/Medium Venue for Meetings & Events | 2025 | View 2025 winners | https://vermontbiz.com/news/2025/may/26/2025-bob-awards-best-business',
  ].join('\n'),

  'jobs.application_email': 'jamestjehle@gmail.com',
  'jobs.heading': 'Join the team\nat Jeff’s.',
  'jobs.intro': 'We’re hiring in downtown Saint Albans. Find your place in the kitchen with a fun, experienced team.',
  'jobs.image': '/media/dining-room.jpg',
  'jobs.image_alt': 'The warm main dining room with wooden booths and tables.',
  'jobs.image_caption': '65 North Main Street · Saint Albans, Vermont',
  'jobs.openings_note': 'Uniforms and paid time off are provided. The restaurant is closed Sundays and Mondays.',
  'jobs.empty_note': 'There are no openings posted right now. Check back soon, or give us a call.',

  'visit.eyebrow': 'Come to the green',
  'visit.heading': 'Your table\nis waiting.',
  'visit.reservations_note':
    'Please call the restaurant to reserve. For other inquiries, requests, or special events, use the restaurant’s contact form.',
  'visit.hours_open_days': 'Tuesday—Saturday',
  'visit.hours_open_times': '11:00 AM—8:30 PM',
  'visit.hours_extra': 'Limited menu 3:00—4:00 PM\nLounge 4:00 PM—close',
  'visit.hours_closed_days': 'Sunday & Monday',
  'visit.hours_closed_note': 'Closed',
  'visit.address': '65 North Main Street\nSaint Albans, Vermont 05478\nBeside Taylor Park',

  'site.name': 'Jeff’s Seafood',
  'site.wordmark_lead': 'Jeff’s',
  'site.wordmark_small': 'Seafood',
  'site.phone_display': '(802) 524-6135',
  'site.menus_url': 'https://jeffsseafoodvt.com/menus',
  'site.contact_url': 'https://jeffsseafoodvt.com/#9348b19c-e100-4b57-87f3-917139bec823',
  'site.maps_url':
    'https://www.google.com/maps/search/?api=1&query=Jeff%27s+Maine+Seafood+65+North+Main+Street+Saint+Albans+VT+05478',
  'site.facebook_url': 'https://www.facebook.com/jeffsmaineseafood',
  'site.instagram_url': 'https://www.instagram.com/jeffsseafoodvt',
  'site.tripadvisor_url':
    'https://www.tripadvisor.com/Restaurant_Review-g57385-d1968473-Reviews-Jeff_s_Maine_Seafood-Saint_Albans_Vermont.html',
  'site.footer_tagline':
    'Fresh catch, local care, and a place at the table in historic downtown Saint Albans.',
  'site.footer_note': 'Gift cards available by phone or in person',
  'site.seo_description':
    'Fresh seafood, steak, pasta, and local ingredients in historic downtown Saint Albans, Vermont.',
};

/** One line on a typed menu: a dish with its price, or a heading like "Appetizers". */
export type Dish = {
  kind: 'dish' | 'heading';
  name: string;
  description: string;
  price: string;
};

export type MenuItem = {
  id: string;
  title: string;
  blurb: string;
  /** Typed dishes and prices. When present the menu gets its own page on the site. */
  dishes?: Dish[];
  /** Small print under a typed menu, e.g. "Prices subject to change". */
  footnote?: string;
  fileUrl: string | null;
  fileType: string | null;
  linkUrl: string | null;
  sortOrder: number;
  status: 'published' | 'draft';
};

/** Shown until the owners add their own menus in /admin. */
export const DEFAULT_MENUS: MenuItem[] = [
  { id: 'lunch', title: 'Lunch', blurb: 'Seafood favorites, salads, sandwiches, pasta, and midday specials.', fileUrl: null, fileType: null, linkUrl: null, sortOrder: 1, status: 'published' },
  { id: 'dinner', title: 'Dinner', blurb: 'Fresh catch, steaks, chicken, pasta, and thoughtfully prepared entrées.', fileUrl: null, fileType: null, linkUrl: null, sortOrder: 2, status: 'published' },
  { id: 'dessert', title: 'Dessert', blurb: 'A sweet finish, from familiar classics to house selections.', fileUrl: null, fileType: null, linkUrl: null, sortOrder: 3, status: 'published' },
  { id: 'drinks', title: 'Drinks', blurb: 'Cocktails, local brews, and relaxed pours in the Lounge at Jeff’s.', fileUrl: null, fileType: null, linkUrl: null, sortOrder: 4, status: 'published' },
  { id: 'wine', title: 'Wine', blurb: 'Bottles and glasses selected to meet seafood, steak, and the moment.', fileUrl: null, fileType: null, linkUrl: null, sortOrder: 5, status: 'published' },
  { id: 'kids', title: 'Kids & platters', blurb: 'Choices for younger guests and seafood platters made for sharing.', fileUrl: null, fileType: null, linkUrl: null, sortOrder: 6, status: 'published' },
];

export type JobItem = {
  id: string;
  title: string;
  schedule: string;
  experience: string;
  duties: string[];
  applyUrl: string;
  sortOrder: number;
  status: 'published' | 'draft';
};

const HIRING_URL = 'https://jeffsseafoodvt.com/jobs';

/** Applications from the jobs page are addressed here unless changed in /admin. */
export const APPLICATION_EMAIL = DEFAULT_CONTENT['jobs.application_email'];

export const DEFAULT_JOBS: JobItem[] = [
  {
    id: 'line-cook',
    title: 'Line Cook',
    schedule: 'AM & PM shifts · Full-time or part-time',
    experience: 'Kitchen experience preferred.',
    duties: [
      'Prepare ingredients and follow kitchen standards for quality and timely service.',
      'Set up, clean, and close stations; keep the kitchen organized.',
      'Learn multiple stations and help teammates with a positive, respectful attitude.',
    ],
    applyUrl: '',
    sortOrder: 1,
    status: 'published',
  },
  {
    id: 'dishwasher',
    title: 'Dishwasher',
    schedule: 'PM shifts',
    experience: 'No experience required. Training available for the right person.',
    duties: [
      'Wash and put away dishes, keeping your station clean and organized.',
      'Help close the kitchen: sweep, mop, and clean equipment.',
      'Support teammates and bring a positive, respectful attitude.',
    ],
    applyUrl: '',
    sortOrder: 2,
    status: 'published',
  },
];

export const HIRING_PAGE_URL = HIRING_URL;
