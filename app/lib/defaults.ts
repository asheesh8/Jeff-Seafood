import { IMPORTED_MENUS } from './menu-data';
export type { MenuItem } from './menu-types';

// The single source of truth for every editable string and image on the site.
//
// Anything the owners save in /admin is layered on top of these defaults at
// render time, so an empty (or unconfigured) store still produces the finished
// site.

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
      { key: 'visit.hours_open_days', label: 'Days you are open', type: 'text', help: 'For example: Tuesday–Thursday' },
      { key: 'visit.hours_open_times', label: 'Times you are open on those days', type: 'text', help: 'For example: 11:00 AM–8:30 PM' },
      { key: 'visit.hours_second_days', optional: true, label: 'More open days with different times (optional)', type: 'text', help: 'For example: Friday–Saturday. Leave this and the next box empty if every open day has the same hours.' },
      { key: 'visit.hours_second_times', optional: true, label: 'Times you are open on those days (optional)', type: 'text', help: 'For example: 11:00 AM–9:00 PM' },
      { key: 'visit.hours_extra', optional: true, label: 'Extra notes about hours', type: 'lines', help: 'One note per line. For example: Lounge: 3:00 PM–close' },
      { key: 'visit.hours_closed_days', label: 'Days you are closed', type: 'text', help: 'For example: Sunday & Monday' },
      { key: 'visit.hours_closed_note', label: 'Word shown under the closed days', type: 'text', help: 'Usually just “Closed”.' },
    ],
  },
  {
    id: 'contact',
    label: 'Phone, address & links',
    summary: 'Phone number, address, Facebook and more',
    blurb: 'How guests reach you. The phone number is used on every “Call to reserve” button.',
    anchor: '/#visit',
    area: 'weekly',
    fields: [
      { key: 'site.phone_display', label: 'Phone number', type: 'text', help: 'Type it the way it should look, for example (802) 524-6135. Every call button uses it.' },
      { key: 'visit.address', label: 'Address', type: 'lines', help: 'One line per line of the address.' },
      { key: 'visit.reservations_note', label: 'Reservations note', type: 'textarea' },
      { key: 'site.maps_url', label: '“Directions” web address (Google Maps)', type: 'text' },
      { key: 'site.reviews_url', label: 'Google reviews web address', type: 'text' },
      { key: 'site.facebook_url', label: 'Facebook page address', type: 'text' },
      { key: 'site.instagram_url', label: 'Instagram page address', type: 'text' },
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
      { key: 'hero.cta_label', label: 'Button words', type: 'text', help: 'The button takes guests down to the menus.' },
    ],
  },
  {
    id: 'menus-text',
    label: 'Menu section wording',
    summary: 'Heading, sentence and the framed food photo',
    blurb: 'The words and the framed photo around the menus on the home page. To change dishes and prices, use “Menus & prices”.',
    anchor: '/#menus',
    area: 'home',
    fields: [
      { key: 'menus.eyebrow', label: 'Small line above the heading', type: 'text' },
      { key: 'menus.heading', label: 'Heading', type: 'text' },
      { key: 'menus.body', label: 'Sentence beside the heading', type: 'textarea' },
      { key: 'menus.image', label: 'Food photo (shown in a frame beside the dishes)', type: 'image', altKey: 'menus.image_alt', help: 'A tall (portrait) photo works best.' },
    ],
  },
  {
    id: 'home-more',
    label: 'Lower home page',
    summary: 'The Our Story and Events boxes, and the Visit heading',
    blurb: 'The two boxes below the menus that lead to the Our Story and Events & Catering pages, and the heading over your hours and address.',
    anchor: '/#visit',
    area: 'home',
    fields: [
      { key: 'home.story_eyebrow', label: 'Our Story box — small line', type: 'text' },
      { key: 'home.story_heading', label: 'Our Story box — heading', type: 'text' },
      { key: 'home.story_text', label: 'Our Story box — sentence', type: 'textarea' },
      { key: 'home.story_link', label: 'Our Story box — link words', type: 'text' },
      { key: 'home.gather_eyebrow', label: 'Events box — small line', type: 'text' },
      { key: 'home.gather_heading', label: 'Events box — heading', type: 'text' },
      { key: 'home.gather_link', label: 'Events box — link words', type: 'text', help: 'The paragraph in this box is the same one on the Events & Catering page.' },
      { key: 'visit.eyebrow', label: 'Visit section — small line', type: 'text' },
      { key: 'visit.heading', label: 'Visit section — heading', type: 'text' },
    ],
  },
  {
    id: 'story',
    label: 'Our Story page',
    summary: 'The history of the restaurant and its photo',
    blurb: 'The Our Story page: the heading, the storefront photo and the two paragraphs of history.',
    anchor: '/our-story',
    area: 'other',
    fields: [
      { key: 'story.heading', label: 'Heading', type: 'textarea' },
      { key: 'story.image', label: 'Photo', type: 'image', altKey: 'story.image_alt' },
      { key: 'story.image_caption', optional: true, label: 'Photo caption', type: 'text' },
      { key: 'story.lede', label: 'First paragraph (larger)', type: 'textarea' },
      { key: 'story.body', label: 'Second paragraph', type: 'textarea' },
    ],
  },
  {
    id: 'gather',
    label: 'Events & Catering page',
    summary: 'Parties, group dining and catering',
    blurb: 'The Events & Catering page: the photo, the paragraph about parties and catering, and the words above the request form.',
    anchor: '/parties',
    area: 'other',
    fields: [
      { key: 'gather.heading', label: 'Heading', type: 'text' },
      { key: 'gather.body', label: 'Paragraph', type: 'textarea', help: 'This paragraph also shows on the home page.' },
      { key: 'gather.image', label: 'Photo', type: 'image', altKey: 'gather.image_alt' },
      { key: 'gather.form_heading', label: 'Heading above the request form', type: 'text' },
      { key: 'gather.form_body', label: 'Sentence above the request form', type: 'textarea' },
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
      { key: 'jobs.empty_note', label: 'Message when there are no openings', type: 'textarea', help: 'Your phone number is added after it automatically.' },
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

  'hero.image': '/media/main-bar.webp',
  'hero.eyebrow': 'From the Coast to Taylor Park',
  'hero.title': 'Jeff’s\nSeafood',
  'hero.intro': 'Fresh seafood, steaks, pasta, and local ingredients—served in the heart of historic downtown Saint Albans.',
  'hero.cta_label': 'View menus',

  'menus.eyebrow': 'From the kitchen & bar',
  'menus.heading': 'Menus',
  'menus.body': 'Seafood, steaks, pasta, and seasonal specials. Browse our menus before you visit.',
  'menus.image': '/media/lobster-roll.webp',
  'menus.image_alt': 'A Maine-style lobster roll and fries on a white plate at Jeff’s Seafood.',

  'home.story_eyebrow': 'Since 1979',
  'home.story_heading': 'Our Story',
  'home.story_text': 'A roadside seafood truck. A market and deli. A restaurant beside Taylor Park.',
  'home.story_link': 'Read our story',
  'home.gather_eyebrow': 'Gather at Jeff’s',
  'home.gather_heading': 'Events & Catering',
  'home.gather_link': 'Explore Events & Catering',

  'story.heading': 'From a roadside truck to a downtown landmark.',
  'story.image': '/media/restaurant-exterior.webp',
  'story.image_alt': 'The front of Jeff’s Seafood on North Main Street, with flower planters and outdoor tables.',
  'story.image_caption': '65 North Main Street · Saint Albans, Vermont',
  'story.lede': 'Jeff’s began in 1979 as a roadside seafood truck, selling fresh catch three times a week. It grew into a market and deli, then opened as a restaurant at 65 North Main Street in 1989.',
  'story.body': 'Today, Jeff’s is a gathering place beside Taylor Park in historic downtown Saint Albans. Seafood remains at the heart of the menu, alongside steaks, chicken, pasta, and seasonal specials.',

  'gather.heading': 'Events & Catering',
  'gather.image': '/media/party-platter.webp',
  'gather.image_alt': 'A seafood platter prepared for a gathering at Jeff’s.',
  'gather.body': 'We would love to host your celebrations, work gatherings, or large dinner parties in our Lounge or middle dining room. We also offer full service or drop-off food or bar service catering off-site! Tell us what you’re planning and we’ll help arrange the right space and menu.',
  'gather.form_heading': 'Tell us about your party.',
  'gather.form_body': 'Share your date, guest count, and what you have in mind. We’ll get in touch to discuss the space, menu, and availability.',

  'jobs.application_email': 'jamestjehle@gmail.com',
  'jobs.heading': 'Jobs at Jeff’s',
  'jobs.intro': 'View current openings and apply below.',
  'jobs.image': '/media/kitchen.webp',
  'jobs.image_alt': 'Pans over the flame in the kitchen at Jeff’s Seafood.',
  'jobs.image_caption': '65 North Main Street · Saint Albans, Vermont',
  'jobs.openings_note': 'See each position for shifts, experience, and responsibilities.',
  'jobs.empty_note': 'There are no openings posted right now. Check back soon, or call us at',

  'visit.eyebrow': '65 North Main Street',
  'visit.heading': 'Visit Jeff’s',
  'visit.reservations_note': 'Please call for table reservations. For group events, visit Events & Catering.',
  'visit.hours_open_days': 'Tuesday–Thursday',
  'visit.hours_open_times': '11:00 AM–8:30 PM',
  'visit.hours_second_days': 'Friday–Saturday',
  'visit.hours_second_times': '11:00 AM–9:00 PM',
  'visit.hours_extra': 'Limited menu: 3:00–4:00 PM\nLounge: 3:00 PM–close',
  'visit.hours_closed_days': 'Sunday & Monday',
  'visit.hours_closed_note': 'Closed',
  'visit.address': '65 North Main Street\nSaint Albans, Vermont 05478\nBeside Taylor Park',

  'site.name': 'Jeff’s Seafood',
  'site.wordmark_lead': 'Jeff’s',
  'site.wordmark_small': 'Seafood',
  'site.phone_display': '(802) 524-6135',
  'site.maps_url': 'https://www.google.com/maps/search/?api=1&query=Jeff%27s+Maine+Seafood+65+North+Main+Street+Saint+Albans+VT+05478',
  'site.reviews_url': 'https://www.google.com/maps?cid=14024873654844875743',
  'site.facebook_url': 'https://www.facebook.com/jeffsmaineseafood',
  'site.instagram_url': 'https://www.instagram.com/jeffsseafoodvt',
  'site.footer_note': 'Gift cards available by phone or in person',
  'site.seo_description': 'Fresh seafood, steak, pasta, and cocktails in downtown Saint Albans, Vermont. View menus, plan a party, or explore jobs at Jeff’s.',
};

export const DEFAULT_MENUS = IMPORTED_MENUS;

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
