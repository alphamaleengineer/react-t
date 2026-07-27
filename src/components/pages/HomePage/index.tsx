import { Button } from '|shadcnui/components/ui/button';
import { PageWrapper } from '|components/wrappers/PageWrapper';
import styles from './styles.module.scss';

export const HomePage = () => {
  return (
    <PageWrapper>
      <section className={styles.home}>
        <h1 className={styles.title}>React Template</h1>
        <p className={styles.description}>Vite + Bun + TanStack Router/Query + shadcn/ui + SCSS</p>
        <div className={styles.actions}>
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
        </div>
      </section>
    </PageWrapper>
  );
};
