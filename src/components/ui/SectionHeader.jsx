import styles from './SectionHeader.module.css';

export default function SectionHeader({ eyebrow, title, description, align = 'center', light = false, as: Tag = 'h2' }) {
  return (
    <header className={`${styles.header} ${styles[align]} ${light ? styles.light : ''}`}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <Tag className={styles.title}>{title}</Tag>
      {description && <p className={styles.description}>{description}</p>}
    </header>
  );
}
