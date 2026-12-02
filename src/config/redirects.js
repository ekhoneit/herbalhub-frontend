/**
 * Permanent (301) redirects for renamed products and categories.
 * When a product slug or category name is changed in the admin panel,
 * add the old -> new pair here so old links (Google, ads, shared links) keep working.
 */

// /product/<old-slug>  ->  /product/<new-slug>
export const productSlugRedirects = {
  // 'old-product-slug': 'new-product-slug',
};

// /product?category=<old name>  ->  /product?category=<new name>
export const categoryRedirects = {
  // 'DIABETES': 'Herbal Care',
};

// /product?subCategory=<old name>  ->  /product?subCategory=<new name>
export const subCategoryRedirects = {
  // 'Old Sub Category': 'New Sub Category',
};
