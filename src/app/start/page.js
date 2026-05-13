'use client';

import { useState } from 'react';
import styles from './Start.module.css';

export default function StartPage() {
  const [step, setStep] = useState(1);

  const options = [
    { id: 'buy', label: 'Buying a home', icon: '🏠' },
    { id: 'refi', label: 'Refinancing', icon: '💰' },
    { id: 'cashout', label: 'Cash-out refinance', icon: '💸' },
  ];

  return (
    <div className={styles.startContainer}>
      <div className={styles.progressHeader}>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${(step / 3) * 100}%` }}></div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.avatar}>
          <div className={styles.avatarCircle}>B</div>
          <p>Hi, I'm Better. How can I help you today?</p>
        </div>

        {step === 1 && (
          <div className={styles.stepContent}>
            <h1 className={styles.title}>What would you like to do?</h1>
            <div className={styles.optionsGrid}>
              {options.map((option) => (
                <button
                  key={option.id}
                  className={styles.optionBtn}
                  onClick={() => setStep(2)}
                >
                  <span className={styles.icon}>{option.icon}</span>
                  <span className={styles.label}>{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className={styles.stepContent}>
            <h1 className={styles.title}>Where are you in the process?</h1>
            <div className={styles.optionsGrid}>
              <button className={styles.optionBtn} onClick={() => setStep(3)}>
                <span className={styles.icon}>🔍</span>
                <span className={styles.label}>Just exploring</span>
              </button>
              <button className={styles.optionBtn} onClick={() => setStep(3)}>
                <span className={styles.icon}>📝</span>
                <span className={styles.label}>Getting pre-approved</span>
              </button>
            </div>
            <button className={styles.backBtn} onClick={() => setStep(1)}>Back</button>
          </div>
        )}

        {step === 3 && (
          <div className={styles.stepContent}>
            <h1 className={styles.title}>Great! Let's get started.</h1>
            <p className={styles.summary}>We'll need a few more details to provide personalized rates.</p>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email address" className={styles.input} />
              <button className="btn btn-primary" style={{ width: '100%' }}>Continue</button>
            </form>
            <button className={styles.backBtn} onClick={() => setStep(2)}>Back</button>
          </div>
        )}
      </div>
    </div>
  );
}
