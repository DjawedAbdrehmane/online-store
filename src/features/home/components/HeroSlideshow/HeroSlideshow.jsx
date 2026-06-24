import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { heroSlides } from '@/data/heroSlides';
import { HERO_AUTOPLAY_INTERVAL } from '@/utils/constants';
import Button from '@/components/Button/Button';
import styles from './HeroSlideshow.module.scss';

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((index) => {
    setCurrent(index);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  // Auto-advance slides
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, HERO_AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  const slide = heroSlides[current];

  return (
    <section
      className={styles.hero}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero slideshow"
    >
      {/* Background Image */}
      <div className={styles.background}>
        {heroSlides.map((s, i) => (
          <div
            key={s.id}
            className={`${styles.slide} ${i === current ? styles.active : ''}`}
            style={{ backgroundImage: `url(${s.image})` }}
          />
        ))}
        <div className={styles.gradientOverlay} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.textBlock}>
          <h1 className={styles.title}>
            {slide.title.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < slide.title.split('\n').length - 1 && <br />}
              </span>
            ))}
          </h1>
          <p className={styles.subtitle}>{slide.subtitle}</p>
          <Button
            variant="primary"
            size="lg"
            as={Link}
            to={slide.ctaLink}
          >
            {slide.cta}
          </Button>
        </div>

        {/* Romantic Quote */}
        <p className={styles.quote}>{slide.quote}</p>
      </div>

      {/* Dots Navigation */}
      <div className={styles.dots}>
        {heroSlides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.activeDot : ''}`}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
