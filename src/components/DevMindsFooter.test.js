import { render, screen, within } from '@testing-library/react';
import { LazyMotion, domMax } from 'framer-motion';
import DevMindsFooter, { PRODUCT_ROWS } from './DevMindsFooter';
import { DEVMINDS_PRODUCTS } from '../devminds-products';

// Pinned copy of the brand kit order (brand-kit/products.json); a kit sync must update both.
const KIT_SLUGS = [
  'portfolio', 'noor', 'ourworks', 'marketplace', 'jobs', 'notes', 'budget-manager', 'date-converter',
  'restaurant-maps', 'ai-meta-cleaner', 'kinetic', 'freelanceos', 'viralmatrix', 'careerforge', 'talabat', 'calc',
];

const renderFooter = () => render(
  <LazyMotion features={domMax} strict>
    <DevMindsFooter />
  </LazyMotion>
);

test('product list matches the 16 brand kit slugs in order', () => {
  expect(DEVMINDS_PRODUCTS.map((product) => product.slug)).toEqual(KIT_SLUGS);
});

test('renders every product as a link tile in a two-row, eight-column grid', () => {
  renderFooter();
  const region = screen.getByRole('region', { name: 'More from DevMinds' });
  const list = within(region).getByRole('list');
  const links = within(list).getAllByRole('link');

  expect(links.map((link) => link.getAttribute('href'))).toEqual(DEVMINDS_PRODUCTS.map((p) => p.url));
  links.forEach((link) => expect(link).toHaveAttribute('rel', 'noopener'));
  expect(PRODUCT_ROWS).toBe(2);
  expect(list.style.getPropertyValue('--dm-rows')).toBe('2');
  expect(list.style.getPropertyValue('--dm-columns')).toBe('8');
});

test('marks the calculator as the current app instead of hiding it', () => {
  renderFooter();
  const current = screen.getByRole('link', { current: 'page' });
  expect(current).toHaveTextContent('Basic Calculator');
  expect(screen.getAllByRole('link').filter((link) => link.hasAttribute('aria-current'))).toHaveLength(1);
});

test('ships a light and a dark icon per tile with fixed dimensions and lazy loading', () => {
  renderFooter();
  screen.getAllByRole('link').forEach((link, index) => {
    // alt="" leaves the icons unnamed: the tile text already names the link.
    const icons = within(link).getAllByRole('img', { name: '' });
    const { slug } = DEVMINDS_PRODUCTS[index];
    expect(icons.map((img) => img.getAttribute('src'))).toEqual([
      `/brand/products/${slug}-icon-light.svg`,
      `/brand/products/${slug}-icon-dark.svg`,
    ]);
    icons.forEach((img) => {
      expect(img).toHaveAttribute('width', '32');
      expect(img).toHaveAttribute('height', '32');
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(img).toHaveAttribute('decoding', 'async');
    });
  });
});
