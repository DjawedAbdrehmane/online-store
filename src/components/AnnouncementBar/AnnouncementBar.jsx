import { ANNOUNCEMENT_TEXT } from '../../utils/constants';
import styles from './AnnouncementBar.module.scss';

export default function AnnouncementBar() {
  return (
    <div className={styles.bar} role="banner">
      <p className={styles.text}>{ANNOUNCEMENT_TEXT}</p>
    </div>
  );
}
