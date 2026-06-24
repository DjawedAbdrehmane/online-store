import React, { useState, useCallback } from 'react';
import { useIntersectionObserver } from '../../hooks';
import styles from './LazyImage.module.scss';

/**
 * Lazy-loaded image with blur-up placeholder and fade-in
 */
const LazyImage = React.memo(function LazyImage({
  src,
  alt,
  className = '',
  aspectRatio,
  objectFit = 'cover',
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [ref, isVisible] = useIntersectionObserver();

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleError = useCallback(() => {
    setHasError(true);
    setIsLoaded(true);
  }, []);

  return (
    <div
      ref={ref}
      className={`${styles.wrapper} ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {/* Shimmer placeholder */}
      {!isLoaded && <div className={styles.placeholder} />}

      {isVisible && !hasError && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={`${styles.image} ${isLoaded ? styles.loaded : ''}`}
          style={{ objectFit }}
          {...props}
        />
      )}

      {hasError && (
        <div className={styles.errorFallback}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>
      )}
    </div>
  );
});

export default LazyImage;
