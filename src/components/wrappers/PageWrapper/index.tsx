import type { PageWrapperT } from './PageWrapper.type';
import styles from './styles.module.scss';

export const PageWrapper = ({ children, className }: PageWrapperT) => {
  return <div className={`${styles.pageWrapper} ${className ?? ''}`.trim()}>{children}</div>;
};
