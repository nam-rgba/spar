import type { Href } from 'expo-router';

export const catalogModules = {
  dishes: {
    titleKey: 'modules.dishes',
    descriptionKey: 'modules.dishesDescription',
    href: '/(app)/dishes',
  },
  dishCategories: {
    titleKey: 'modules.dishCategories',
    descriptionKey: 'modules.dishCategoriesDescription',
    href: '/(app)/dish-categories',
  },
  ingredients: {
    titleKey: 'modules.ingredients',
    descriptionKey: 'modules.ingredientsDescription',
    href: '/(app)/ingredients',
  },
  materials: {
    titleKey: 'modules.materials',
    descriptionKey: 'modules.materialsDescription',
    href: '/(app)/materials',
  },
  providers: {
    titleKey: 'modules.providers',
    descriptionKey: 'modules.providersDescription',
    href: '/(app)/providers',
  },
  units: {
    titleKey: 'modules.units',
    descriptionKey: 'modules.unitsDescription',
    href: '/(app)/config/units',
  },
  tables: {
    titleKey: 'modules.tables',
    descriptionKey: 'modules.tablesDescription',
    href: '/(app)/tables',
  },
} as const satisfies Record<
  string,
  {
    titleKey: string;
    descriptionKey: string;
    href: Href;
  }
>;

export type CatalogModuleId = keyof typeof catalogModules;
