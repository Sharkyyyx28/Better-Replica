import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <h2 className={styles.logo}>Better</h2>
            <p className={styles.tagline}>Making homeownership simpler, faster — and most importantly, more accessible for all Americans.</p>
          </div>
          
          <div className={styles.linksGrid}>
            <div className={styles.column}>
              <h3>Resources</h3>
              <ul>
                <li>Home Buying Guide</li>
                <li>Mortgage Calculator</li>
                <li>Glossary</li>
              </ul>
            </div>
            <div className={styles.column}>
              <h3>Company</h3>
              <ul>
                <li>About Us</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Better Replica. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
