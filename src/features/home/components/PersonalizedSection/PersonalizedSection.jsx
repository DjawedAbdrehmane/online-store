import { Link } from 'react-router-dom';
import Button from '@/components/Button/Button';
import LazyImage from '@/components/LazyImage/LazyImage';
import { useIntersectionObserver } from '@/hooks';
import styles from './PersonalizedSection.module.scss';

export default function PersonalizedSection() {
  const [ref, isVisible] = useIntersectionObserver();

  const items = [
    {
      name: 'Black & Rose Gold Set',
      image: '/images/products/black-rose-gold-1.jpg',
      slug: 'black-rose-gold-set',
    },
    {
      name: 'Bar Name Bracelets',
      image: '/images/products/bar-name-1.jpg',
      slug: 'bar-name-bracelets',
    },
  ];

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Personalized His & Hers Bracelets</h2>
          <p className={styles.subheading}>Engrave Your Name & Initials</p>
        </div>

        <div className={`${styles.grid} ${isVisible ? styles.visible : ''}`}>
          {items.map((item, i) => (
            <Link
              key={item.slug}
              to={`/product/${item.slug}`}
              className={styles.card}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className={styles.imageWrapper}>
                <LazyImage
                  src={item.image}
                  alt={item.name}
                  aspectRatio="4/3"
                />
              </div>
              <h3 className={styles.cardName}>{item.name}</h3>
            </Link>
          ))}
        </div>

        <div className={styles.cta}>
          <Button variant="primary" size="lg" as={Link} to="/shop/name-engraved">
            Shop Personalized
          </Button>
        </div>
      </div>
    </section>
  );
}
