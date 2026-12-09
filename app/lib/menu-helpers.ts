import { IMPORTED_MENUS } from './menu-data';
import type { MenuItem, MenuSection } from './menu-types';

export function resolveMenus(menus: MenuItem[], initialized = false): MenuItem[] {
  const source = menus.length || initialized ? menus : IMPORTED_MENUS;
  return source.map(menu => {
    const original = IMPORTED_MENUS.find(item => item.id === menu.id);
    return { ...menu, sections: menu.sections ?? original?.sections ?? [], note: menu.note ?? original?.note ?? '' };
  }).sort((a, b) => a.sortOrder - b.sortOrder);
}

export function publishedMenus(menus: MenuItem[]): MenuItem[] {
  return menus.filter(menu => menu.status === 'published').map(menu => ({ ...menu,
    sections: (menu.sections ?? []).filter(section => section.status === 'published').map(section => ({ ...section, dishes: section.dishes.filter(dish => dish.status === 'published') })).filter(section => section.dishes.length > 0),
  })).filter(menu => menu.sections!.length > 0);
}

export function validateMenuSections(input: unknown): MenuSection[] {
  if (!Array.isArray(input) || input.length > 30) throw new Error('Use up to 30 sections per menu.');
  const ids = new Set<string>();
  const text = (value: unknown, maximum: number, label: string, required = false) => {
    if (typeof value !== 'string' || value.length > maximum || (required && !value.trim())) throw new Error(`Check ${label}: ${required ? 'required, ' : ''}up to ${maximum} characters.`);
    return value.trim();
  };
  const id = (value: unknown) => {
    if (typeof value !== 'string' || !/^[a-z0-9-]{1,100}$/.test(value) || ids.has(value)) throw new Error('Section and dish identifiers must be unique.');
    ids.add(value); return value;
  };
  return input.map(section => {
    if (!section || typeof section !== 'object' || !Array.isArray(section.dishes) || section.dishes.length > 100) throw new Error('Use up to 100 dishes per section.');
    return { id: id(section.id), title: text(section.title, 120, 'section names', true), note: text(section.note, 2000, 'section notes'), status: section.status === 'draft' ? 'draft' : 'published',
      dishes: section.dishes.map((dish: Record<string, unknown>) => {
        if (!dish || typeof dish !== 'object') throw new Error('Check the dish details.');
        return { id: id(dish.id), name: text(dish.name, 160, 'dish names', true), description: text(dish.description, 1500, 'dish descriptions'), price: text(dish.price, 100, 'prices'), status: dish.status === 'draft' ? 'draft' : 'published' };
      }),
    };
  });
}
