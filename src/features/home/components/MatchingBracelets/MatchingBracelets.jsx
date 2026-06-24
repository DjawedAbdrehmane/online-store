import { useEffect, useState } from 'react';
import { productService } from '@/services/productService';
import ProductCard from '@/components/ProductCard/ProductCard';
import { useIntersectionObserver } from '@/hooks';
import styles from './MatchingBracelets.module.scss';

export default function MatchingBracelets() {
  const [products, setProducts] = useState([]);
  const [ref, isVisible] = useIntersectionObserver();

  useEffect(() => {
    productService.getFeaturedProducts().then(setProducts);
  }, []);

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Matching Bracelets</h2>
        <div className={`${styles.grid} ${isVisible ? styles.visible : ''}`}>
          {products.map((product, i) => (
            <div
              key={product.id}
              className={styles.gridItem}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
