/**
 * Locators for the Amazon home page.
 * Plain string selectors only — page objects decide how to use them.
 * A DOM/selector change is a one-line fix here, never a hunt through specs.
 */
export const HomeLocators = {
  amazonLogo: '#nav-logo-sprites',
  searchBox: '#twotabsearchtextbox',
  searchButton: '#nav-search-submit-button',
  navHamburgerMenu: '#nav-hamburger-menu',
  cartIcon: '#nav-cart',
  accountAndListsMenu: '#nav-link-accountList',
  todaysDealsLink: 'a:has-text("Today\'s Deals")',
  countrySelector: '#nav-global-location-popover-link',
};
