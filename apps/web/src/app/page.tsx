import styles from './page.module.css';

const links = [
  { label: 'GitHub', href: 'https://github.com/thunkworksdev' },
  { label: 'X', href: 'https://x.com/thunkworks' },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Welcome to Thunkworks</h1>
      <p className={styles.message}>Our website is currently under construction.</p>
      <nav className={styles.links} aria-label="Thunkworks elsewhere">
        {links.map(({ label, href }) => (
          <a
            key={href}
            className={styles.link}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>
        ))}
      </nav>
    </main>
  );
}
