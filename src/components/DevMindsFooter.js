import { m } from "framer-motion"
import { CURRENT_PRODUCT_SLUG, DEVMINDS_PRODUCTS, productIconSrc } from "../devminds-products"
import { SPRING, tileHover, tileTap } from "../motion/tokens"

// The family always fits in two rows; columns follow from the product count
// so adding a product to the data module never needs a CSS change.
export const PRODUCT_ROWS = 2;
const PRODUCT_COLUMNS = Math.ceil(DEVMINDS_PRODUCTS.length / PRODUCT_ROWS);

const ICON_SIZE = 32;

const HEADING_ID = 'devminds-products-heading';

const ProductTile = ({ product }) => {
  const isCurrent = product.slug === CURRENT_PRODUCT_SLUG;
  return (
    <li className="dmItem">
      <m.a
        className="dmTile"
        href={product.url}
        rel="noopener"
        aria-current={isCurrent ? 'page' : undefined}
        whileHover={tileHover}
        whileTap={tileTap}
        transition={SPRING.press}
      >
        {/* Both marks are in the markup; CSS shows the one for the active theme,
            so a theme switch never waits on a request or flashes. */}
        <span className="dmIcon">
          {['light', 'dark'].map((variant) => (
            <img
              key={variant}
              className={`dmIcon--${variant}`}
              src={productIconSrc(product.slug, variant)}
              alt=""
              width={ICON_SIZE}
              height={ICON_SIZE}
              loading="lazy"
              decoding="async"
            />
          ))}
        </span>
        <span className="dmName">{product.name}</span>
        <span className="dmDescriptor">{product.descriptor}</span>
      </m.a>
    </li>
  );
};

const DevMindsFooter = () => (
  <footer className="siteFooter">
    <h2 className="dmHeading" id={HEADING_ID}>More from DevMinds</h2>
    {/* Focusable so keyboard users can scroll the track on narrow screens. */}
    <div className="dmScroller" role="region" aria-labelledby={HEADING_ID} tabIndex={0}>
      <ul
        className="dmGrid"
        style={{ '--dm-rows': PRODUCT_ROWS, '--dm-columns': PRODUCT_COLUMNS }}
      >
        {DEVMINDS_PRODUCTS.map((product) => (
          <ProductTile key={product.slug} product={product} />
        ))}
      </ul>
    </div>
  </footer>
)

export default DevMindsFooter
