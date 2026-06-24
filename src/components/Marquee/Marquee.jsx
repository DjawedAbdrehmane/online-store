import styles from './Marquee.module.scss';

export default function Marquee() {
  const items = [
    'Handcrafted with Love 💗',
    'Free Engraving on All Orders',
    'His & Hers Matching Sets',
    'Premium Rose Gold Finish',
    'Free Shipping Over $50',
    'Personalized Couple Bracelets',
  ];

  // Double the items for seamless loop
  const doubledItems = [...items, ...items];

  return (
    <section className={styles.marquee} aria-label="Scrolling announcements">
      <div className={styles.track}>
        {doubledItems.map((item, i) => (
          <span key={i} className={styles.item}>
            {item}
            <span className={styles.separator}>✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
