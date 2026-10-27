export type MenuDish = { id: string; name: string; description: string; price: string; status: 'published' | 'draft' };
export type MenuSection = { id: string; title: string; note: string; status: 'published' | 'draft'; dishes: MenuDish[] };
export type MenuItem = {
  id: string;
  title: string;
  blurb: string;
  note?: string;
  sections?: MenuSection[];
  sortOrder: number;
  status: 'published' | 'draft';
  // Kept for compatibility with existing saved menu records.
  fileUrl: string | null;
  fileType: string | null;
  linkUrl: string | null;
};
