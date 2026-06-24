import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import useCartStore, { selectAddItem } from '../../stores/useCartStore';
import useUIStore from '../../stores/useUIStore';
import LazyImage from '../LazyImage/LazyImage';
import Button from '../Button/Button';
import styles from './ProductCard.module.scss';

/**
 * Product Card — used in grids, collection pages, etc.
 */
const ProductCard = React.memo(function ProductCard({ product }) {
  const addItem = useCartStore(selectAddItem);
  const openCartDrawer = useUIStore((s) => s.openCartDrawer);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.variants?.[0]?.id);
    openCartDrawer();
  };

  const discountPercent = product.compareAtPrice
    ? Math.round(
        ((product.compareAtPrice - product.price) / product.compareAtPrice) *
          100
      )
    : null;

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.slug}`} className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <LazyImage
            src={product.images[0]}
            alt={product.name}
            aspectRatio="1/1"
          />
          {discountPercent && (
            <span className={styles.saleBadge}>-{discountPercent}%</span>
          )}
          <div className={styles.overlay}>
            <Button
              variant="primary"
              size="sm"
              onClick={handleAddToCart}
            >
              Shop Now
            </Button>
          </div>
        </div>
      </Link>
      <div className={styles.info}>
        <h3 className={styles.name}>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <div className={styles.pricing}>
          <span className={styles.price}>
            {formatCurrency(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className={styles.comparePrice}>
              {formatCurrency(product.compareAtPrice)}
            </span>
          )}
        </div>
        {product.rating && (
          <div className={styles.rating} aria-label={`${product.rating} out of 5 stars`}>
            <span className={styles.stars}>
              {'★'.repeat(Math.round(product.rating))}
              {'☆'.repeat(5 - Math.round(product.rating))}
            </span>
            <span className={styles.reviewCount}>({product.reviewCount})</span>
          </div>
        )}
      </div>
    </article>
  );
});

export default ProductCard;
