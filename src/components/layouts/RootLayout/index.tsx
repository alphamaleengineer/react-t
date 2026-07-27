import type { RootLayoutT } from './RootLayout.type';
import styles from './styles.module.scss';

export const RootLayout = ({ children }: RootLayoutT) => {
  return <div className={styles.root}>{children}</div>;
};
