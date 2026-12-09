import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

// Match the project's TypeScript module resolution when running these pure
// data/validation checks with Node's native TypeScript support.
registerHooks({ resolve(specifier, context, next) {
  try { return next(specifier, context); } catch (error) {
    if (error.code === 'ERR_MODULE_NOT_FOUND' && specifier.startsWith('.') && context.parentURL?.includes('/app/lib/')) return next(specifier + '.ts', context);
    throw error;
  }
} });
const { resolveMenus, publishedMenus, validateMenuSections } = await import('../app/lib/menu-helpers.ts');
const { IMPORTED_MENUS } = await import('../app/lib/menu-data.ts');

test('imports the fall lunch and dinner menus and retains the existing dessert choices', () => {
  assert.deepEqual(IMPORTED_MENUS.map(menu => menu.sections.reduce((sum, section) => sum + section.dishes.length, 0)), [35, 37, 6]);
  for (const menu of IMPORTED_MENUS) assert.doesNotThrow(() => validateMenuSections(menu.sections));
});
test('uses fall prices in both menus, including the $37 lobster roll', () => {
  const lookup = (menuId, name) => IMPORTED_MENUS.find(menu => menu.id === menuId).sections.flatMap(section => section.dishes).find(dish => dish.name === name).price;
  assert.equal(lookup('lunch', 'Shrimp Scampi'), '$22');
  assert.equal(lookup('dinner', 'Shrimp Scampi'), '$26');
  assert.equal(lookup('lunch', 'B.L.T. Salad'), '$16');
  assert.equal(lookup('dinner', 'B.L.T. Salad'), '$16');
  assert.equal(lookup('lunch', 'Lobster Roll'), '$37');
  assert.equal(lookup('dinner', 'Lobster Roll'), '$37');
  assert.equal(lookup('lunch', 'French Onion Dip'), '$14');
  assert.equal(lookup('dinner', 'The Gladstone'), '$31');
});
test('an explicitly emptied menu collection stays empty', () => {
  assert.equal(resolveMenus([]).length, 3);
  assert.equal(resolveMenus([], true).length, 0);
});
test('legacy records receive matching imported dishes without replacing custom metadata', () => {
  const legacy = { ...IMPORTED_MENUS[0], title: 'Midday', sections: undefined };
  assert.equal(resolveMenus([legacy])[0].title, 'Midday');
  assert.equal(resolveMenus([legacy])[0].sections[0].dishes.length, 10);
});
test('hidden menus, sections, and dishes never reach the public menu', () => {
  const menus = structuredClone(IMPORTED_MENUS);
  menus[1].status = 'draft';
  menus[0].sections[0].status = 'draft';
  menus[0].sections[1].dishes[0].status = 'draft';
  const result = publishedMenus(menus);
  assert.equal(result.some(menu => menu.id === 'dinner'), false);
  assert.equal(result[0].sections.some(section => section.id === 'starters'), false);
  assert.equal(result[0].sections[0].dishes.some(dish => dish.name === 'Jeff’s Chef Salad'), false);
  assert.equal(menus[0].sections[0].dishes.length, 10);
});
test('rejects malformed dish data, duplicate identifiers, and excessive sections', () => {
  const section = structuredClone(IMPORTED_MENUS[0].sections[0]);
  section.dishes[0].price = { value: 7 };
  assert.throws(() => validateMenuSections([section]));
  section.dishes[0].price = '$7';
  section.dishes[0].id = section.dishes[1].id;
  assert.throws(() => validateMenuSections([section]));
  assert.throws(() => validateMenuSections(new Array(31).fill({})));
});
