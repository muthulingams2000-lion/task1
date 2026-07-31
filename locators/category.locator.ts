/**
 * Locators for category navigation (hamburger / side menu on Amazon).
 */
export const CategoryLocators = {
  hamburgerMenuButton: '#nav-hamburger-menu',
  sideNavPanel: '#hmenu-content',
  sideNavCategoryLink: (categoryName: string) => `#hmenu-content a:has-text("${categoryName}")`,
  categoryPageTitle: '#s-result-count, .category-page-title',
  breadcrumb: '#wayfinding-breadcrumbs_container',
  subCategoryLink: (subCategoryName: string) => `a:has-text("${subCategoryName}")`,
};
