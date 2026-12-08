// DevMinds product family, synced by hand from the shared brand kit
// (brand-kit/products.json). This is the only place the list lives: the footer
// reads it, and the order matches the kit so every app shows the same sequence.
// Kept static on purpose so the footer adds no runtime network dependency.

/**
 * @typedef {Object} DevMindsProduct
 * @property {string} slug        Kit identifier; also names the icon files.
 * @property {string} name        Display name.
 * @property {string} descriptor  One-line summary shown under the name.
 * @property {string} url         Canonical live URL.
 */

/** Slug of the app this repository ships, used to mark its own tile. */
export const CURRENT_PRODUCT_SLUG = 'calc';

/** @type {ReadonlyArray<Readonly<DevMindsProduct>>} */
export const DEVMINDS_PRODUCTS = Object.freeze([
  { slug: 'portfolio', name: 'DevMinds Portfolio & CMS', descriptor: 'Digital product studio', url: 'https://devminds.net/' },
  { slug: 'noor', name: 'Noor — Senior Software Engineer', descriptor: '3D engineering portfolio', url: 'https://noor.devminds.net/' },
  { slug: 'ourworks', name: 'DevMinds Works', descriptor: 'Case studies & shipped work', url: 'https://ourworks.devminds.net/' },
  { slug: 'marketplace', name: 'DevMinds Marketplace', descriptor: 'Buy, sell & rent online', url: 'https://marketplace.devminds.net/' },
  { slug: 'jobs', name: 'DevMinds Jobs', descriptor: 'Jobs, companies & hiring', url: 'https://jobs.devminds.net/' },
  { slug: 'notes', name: 'DevMinds Notes', descriptor: 'Free note-taking app', url: 'https://notes.devminds.net/' },
  { slug: 'budget-manager', name: 'DevMinds Budget App', descriptor: 'Budget planning & tracking', url: 'https://budget-manager.devminds.net/' },
  { slug: 'date-converter', name: 'DevMinds Date Converter', descriptor: 'Every calendar, one moment.', url: 'https://date-converter.devminds.net/' },
  { slug: 'restaurant-maps', name: 'Restaurant Maps', descriptor: 'Find restaurants on a map', url: 'https://resturant-maps.devminds.net/' },
  { slug: 'ai-meta-cleaner', name: 'AI Meta Cleaner', descriptor: 'Image metadata scrubber', url: 'https://ai-meta-cleaner.devminds.net/' },
  { slug: 'kinetic', name: 'KineticAI', descriptor: 'AI fitness & form coach', url: 'https://kinetic.devminds.net/' },
  { slug: 'freelanceos', name: 'FreelanceOS', descriptor: 'Contracts, receipts & scope', url: 'https://freelanceos.devminds.net/' },
  { slug: 'viralmatrix', name: 'ViralMatrix AI', descriptor: 'Videos to vertical shorts', url: 'https://viralmatrix.devminds.net/' },
  { slug: 'careerforge', name: 'CareerForge AI', descriptor: 'AI resume builder', url: 'https://careerforge.devminds.net/' },
  { slug: 'talabat', name: 'Talabat Clone', descriptor: 'Food delivery UI demo', url: 'https://talabatclone.vercel.app/' },
  { slug: 'calc', name: 'Basic Calculator', descriptor: 'Simple online calculator', url: 'https://calc-seven-rho.vercel.app/' },
].map(Object.freeze));

/**
 * Kit icons live in public/brand/products as <slug>-icon-<variant>.svg:
 * "light" is the blue mark for light surfaces, "dark" the orange one.
 * @param {string} slug
 * @param {'light' | 'dark'} variant
 * @returns {string}
 */
export const productIconSrc = (slug, variant) =>
  `${process.env.PUBLIC_URL}/brand/products/${slug}-icon-${variant}.svg`;
