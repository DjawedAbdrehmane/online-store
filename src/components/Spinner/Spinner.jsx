import styles from './Spinner.module.scss';

/**
 * Loading spinner component
 */
export default function Spinner({ size = 40, className = '' }) {
  return (
    <div className={`${styles.wrapper} ${className}`}>
      <div
        className={styles.spinner}
        style={{ width: size, height: size }}
        role="status"
        aria-label="Loading"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
