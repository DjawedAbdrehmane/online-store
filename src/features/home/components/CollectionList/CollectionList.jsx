import { useEffect, useState } from 'react';
import { productService } from '@/services/productService';
import CollectionCard from '@/components/CollectionCard/CollectionCard';
import { useIntersectionObserver } from '@/hooks';
import styles from './CollectionList.module.scss';

export default function CollectionList() {
  const [collections, setCollections] = useState([]);
  const [ref, isVisible] = useIntersectionObserver();

  useEffect(() => {
    productService.getAllCollections().then(setCollections);
  }, []);

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={`${styles.grid} ${isVisible ? styles.visible : ''}`}>
          {collections.map((collection, i) => (
            <div
              key={collection.id}
              className={styles.gridItem}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <CollectionCard collection={collection} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
