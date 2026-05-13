import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Mortgages <br /> made simple
            </h1>
            <div className={styles.heroCTA}>
              <Link href="/start" className="btn btn-primary">
                Start my approval
              </Link>
              <span className={styles.timerText}>
                3 min | No credit impact
              </span>
            </div>
            
            <div className={styles.googleRating}>
              <span className={styles.stars}>★★★★★</span>
              <span>4.8 Stars | 10k+ Google reviews</span>
            </div>
          </div>
        </div>
        
        <div className={styles.heroImageContainer}>
          <Image 
            src="/hero-image.png" 
            alt="Happy couple with new home keys" 
            width={800} 
            height={600} 
            className={styles.heroImage}
            priority
          />
        </div>
      </section>

      {/* Trust Section */}
      <section className={`${styles.trustSection} section-padding`}>
        <div className="container">
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <h2>Best of both worlds</h2>
              <p>Better technology and better human support. We’ve automated the boring stuff so our experts can focus on you.</p>
            </div>
            <div className={styles.trustItem}>
              <h2>Zero hidden fees</h2>
              <p>We don’t charge origination, application, or underwriting fees. Our goal is to save you money, not charge you for it.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
