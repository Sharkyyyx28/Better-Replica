import Image from 'next/image';
import styles from './AboutUs.module.css';

export default function AboutUs() {
  return (
    <div className={styles.aboutPage}>
      <section className={styles.intro}>
        <div className="container">
          <h4 className={styles.label}>Our mission</h4>
          <h1 className={styles.title}>
            We’re making homeownership simpler, faster — and most importantly, more accessible for all Americans.
          </h1>
        </div>
      </section>

      <section className={`${styles.story} section-padding`}>
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storyContent}>
              <h2>The status quo is broken</h2>
              <p>
                The traditional mortgage process is inefficient and expensive. It relies on outdated technology and fragmented systems that make homeownership harder than it should be.
              </p>
              <p>
                Better was founded to change that. We’ve rebuilt the mortgage infrastructure from the ground up to create a faster, cheaper, and more transparent experience.
              </p>
            </div>
            <div className={styles.storyImage}>
              <Image 
                src="/team.png" 
                alt="Better team working" 
                width={600} 
                height={400} 
                className={styles.storyImg}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.timeline} section-padding`}>
        <div className="container">
          <h2 className={styles.timelineTitle}>How we’re changing things</h2>
          <div className={styles.timelineGrid}>
            <div className={styles.timelineItem}>
              <div className={styles.year}>2016</div>
              <p>Better Mortgage launches with a mission to digitize the mortgage process.</p>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.year}>2019</div>
              <p>We introduce Better Real Estate to simplify the entire home buying journey.</p>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.year}>Today</div>
              <p>Over $100B in home loans funded and thousands of happy homeowners.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
