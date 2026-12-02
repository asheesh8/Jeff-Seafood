import { IMPORTED_MENUS } from './menu-data';
export type { MenuItem } from './menu-types';

// The single source of truth for every editable string and image on the site.
//
// Saved admin content is layered over these defaults at render time.

export type FieldType = 'text' | 'textarea' | 'lines' | 'image' | 'toggle';

export type FieldDef = {
  key: string;
  label: string;
  type: FieldType;
  help?: string;
};

export type GroupDef = {
  id: string;
  label: string;
  blurb: string;
  fields: FieldDef[];
};
/**
 * The sections the restaurant actually edits. Everything else on the page keeps
 * the wording in DEFAULT_CONTENT below, which is what the site launched with.
 */
export const CONTENT_GROUPS: GroupDef[] = [
  {
    id: 'announcement',
    label: 'Announcement bar',
    blurb:
      'A single line across the very top of every page. Use it for a holiday closing, a private event, or a special. Turn it off when there is nothing to say.',
    fields: [
      { key: 'announcement.enabled', label: 'Show the bar', type: 'toggle' },
      { key: 'announcement.text', label: 'Message', type: 'text', help: 'Keep it to one short sentence.' },
      {
        key: 'announcement.link_label',
        label: 'Link label (optional)',
        type: 'text',
        help: 'Leave both link fields empty for a message with no link.',
      },
      { key: 'announcement.link_url', label: 'Link address (optional)', type: 'text' },
    ],
  },
  {
    id: 'photos',
    label: 'Website photos',
    blurb: 'Replace the photos used on the four public pages. Upload JPG, PNG, WEBP, GIF, or AVIF files.',
    fields: [
      { key: 'hero.image', label: 'Home hero — main bar', type: 'image' },
      { key: 'menus.image', label: 'Home menu photo', type: 'image' },
      { key: 'menus.image_alt', label: 'Menu photo description', type: 'text' },
      { key: 'story.image', label: 'Our Story photo', type: 'image' },
      { key: 'story.image_alt', label: 'Story photo description', type: 'text' },
      { key: 'gather.image', label: 'Events & Catering photo', type: 'image' },
      { key: 'gather.image_alt', label: 'Events & Catering photo description', type: 'text' },
      { key: 'jobs.image', label: 'Jobs photo', type: 'image' },
      { key: 'jobs.image_alt', label: 'Jobs photo description', type: 'text' },
    ],
  },
  {
    id: 'visit',
    label: 'Hours & visiting',
    blurb: 'Reservations, opening hours, and the address. Change hours here and they update everywhere.',
    fields: [
      { key: 'visit.hours_open_days', label: 'Open days', type: 'text' },
      { key: 'visit.hours_open_times', label: 'Open times', type: 'text' },
      { key: 'visit.hours_second_days', label: 'Additional open days', type: 'text' },
      { key: 'visit.hours_second_times', label: 'Additional open times', type: 'text' },
      {
        key: 'visit.hours_extra',
        label: 'Extra hours notes',
        type: 'lines',
        help: 'One note per line — for example "Bar 4:00 PM—close".',
      },
      { key: 'visit.hours_closed_days', label: 'Closed days', type: 'text' },
      { key: 'visit.hours_closed_note', label: 'Closed note', type: 'text' },
      { key: 'visit.address', label: 'Address', type: 'lines', help: 'One line per line break.' },
      { key: 'visit.reservations_note', label: 'Reservations paragraph', type: 'textarea' },
    ],
  },
];

export const DEFAULT_CONTENT: Record<string, string> = {
  "announcement.enabled": "false",
  "announcement.text": "",
  "announcement.link_label": "",
  "announcement.link_url": "",
  "hero.image": "/media/main-bar.webp",
  "hero.intro": "Fresh seafood, steaks, pasta, and local ingredients—served in the heart of historic downtown Saint Albans.",
  "menus.body": "Seafood, steaks, pasta, and seasonal specials. Browse our menus before you visit.",
  "menus.note": "Selections and prices may change. Call for current specials.",
  "menus.image": "/media/lobster-roll.webp",
  "menus.image_alt": "A Maine-style lobster roll and fries on a white plate at Jeff’s Seafood.",
  "story.image": "/media/restaurant-exterior.webp",
  "story.image_alt": "The front of Jeff’s Seafood on North Main Street, with flower planters and outdoor tables.",
  "story.lede": "Jeff’s began in 1979 as a roadside seafood truck, selling fresh catch three times a week. It grew into a market and deli, then opened as a restaurant at 65 North Main Street in 1989.",
  "story.body": "Today, Jeff’s is a gathering place beside Taylor Park in historic downtown Saint Albans. Seafood remains at the heart of the menu, alongside steaks, chicken, pasta, and seasonal specials.",
  "gather.image": "/media/party-platter.webp",
  "gather.image_alt": "A seafood platter prepared for a gathering at Jeff’s.",
  "gather.body": "We would love to host your celebrations, work gatherings, or large dinner parties in our Lounge or middle dining room. We also offer full service or drop-off food or bar service catering off-site! Tell us what you’re planning and we’ll help arrange the right space and menu.",
  "jobs.image": "/media/kitchen.webp",
  "jobs.image_alt": "Pans over the flame in the kitchen at Jeff’s Seafood.",
  "visit.reservations_note": "Please call for table reservations. For group events, visit Events & Catering.",
  "visit.hours_open_days": "Tuesday–Thursday",
  "visit.hours_open_times": "11:00 AM–8:30 PM",
  "visit.hours_second_days": "Friday–Saturday",
  "visit.hours_second_times": "11:00 AM–9:00 PM",
  "visit.hours_extra": "Limited menu: 3:00–4:00 PM\nLounge: 3:00 PM–close",
  "visit.hours_closed_days": "Sunday & Monday",
  "visit.hours_closed_note": "Closed",
  "visit.address": "65 North Main Street\nSaint Albans, Vermont 05478\nBeside Taylor Park",
  "site.name": "Jeff’s Seafood",
  "site.wordmark_lead": "Jeff’s",
  "site.wordmark_small": "Seafood",
  "site.phone_display": "(802) 524-6135",
  "site.phone_dial": "+18025246135",
  "site.menus_url": "https://jeffsseafoodvt.com/menus",
  "site.maps_url": "https://www.google.com/maps/search/?api=1&query=Jeff%27s+Maine+Seafood+65+North+Main+Street+Saint+Albans+VT+05478",
  "site.reviews_url": "https://www.google.com/maps?cid=14024873654844875743",
  "site.facebook_url": "https://www.facebook.com/jeffsmaineseafood",
  "site.instagram_url": "https://www.instagram.com/jeffsseafoodvt",
  "site.footer_note": "Gift cards available by phone or in person",
  "site.seo_description": "Fresh seafood, steak, pasta, and cocktails in downtown Saint Albans, Vermont. View menus, plan a party, or explore jobs at Jeff’s."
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

/** Applications from the jobs page are addressed here. */
export const APPLICATION_EMAIL = 'jamestjehle@gmail.com';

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
