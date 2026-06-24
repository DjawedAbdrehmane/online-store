import React from 'react';
import { Link } from 'react-router-dom';
import LazyImage from '../LazyImage/LazyImage';
import Button from '../Button/Button';
import styles from './CollectionCard.module.scss';

/**
 * Collection Card — displays a collection with image and link
 */
const CollectionCard = React.memo(function CollectionCard({ collection }) {
  return (
    <article className={styles.card}>
      <Link to={`/shop/${collection.slug}`} className={styles.link}>
        <div className={styles.imageWrapper}>
          <LazyImage
            src={collection.image}
            alt={collection.name}
            aspectRatio="4/3"
          />
        </div>
        <div className={styles.info}>
          <h3 className={styles.name}>{collection.name}</h3>
          <Button variant="outline" size="sm" as="span">
            View Collection
          </Button>
        </div>
      </Link>
    </article>
  );
});

export default CollectionCard;
