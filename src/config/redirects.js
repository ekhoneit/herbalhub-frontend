/**
 * Permanent (301) redirects for renamed products and categories.
 * When a product slug or category name is changed in the admin panel,
 * add the old -> new pair here so old links (Google, ads, shared links) keep working.
 */

// /product/<old-slug>  ->  /product/<new-slug>
export const productSlugRedirects = {
  // 'old-product-slug': 'new-product-slug',
  'dia-3-diabetes-care-with-free-diabetes-test-machine': 'dia-3-2-pack-combo-offer',
  'dia-3-2-pack-combo-free-pcl-care-meter': 'dia-3-2-pack-combo-offer',
  'pain-relief-200gm': 'herbal-massage-oil-200gm',
  'gasto-detox-100gm': 'gastro-detox-100gm',
  'dexton-herbal-coughf': 'dexton-herbal-syrup',
  'power-booster': 'herbal-honey-mix',
};

// /product?category=<old name>  ->  /product?category=<new name>
export const categoryRedirects = {
  // 'OLD NAME': 'New Name',
  'DIABETES': 'HERBAL CARE',
  'Natural Suppliment': 'Natural Wellness',
  'Natural Supplement': 'Natural Wellness',
};

// /product?subCategory=<old name>  ->  /product?subCategory=<new name>
export const subCategoryRedirects = {
  // 'Old Sub Category': 'New Sub Category',
  'DIABETES': 'HERBAL CARE',
  'Natural Suppliment': 'Natural Wellness',
  'Natural Supplement': 'Natural Wellness',
};
