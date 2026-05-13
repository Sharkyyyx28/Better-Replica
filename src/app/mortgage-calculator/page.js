'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './MortgageCalculator.module.css';

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const monthlyRate = (interestRate / 100) / 12;
  const numberOfPayments = loanTerm * 12;
  const loanAmount = homePrice - downPayment;

  const principalAndInterest = monthlyRate === 0 
    ? loanAmount / numberOfPayments 
    : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  const propertyTax = 265;
  const homeownersInsurance = 132;
  const totalMonthlyPayment = principalAndInterest + propertyTax + homeownersInsurance;


  return (
    <div className={styles.calculatorPage}>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>Mortgage Calculator</h1>
          <p className={styles.subtitle}>
            Estimate your monthly mortgage payment with our easy-to-use calculator.
          </p>
        </div>
      </section>

      <section className={`${styles.calculatorSection} section-padding`}>
        <div className="container">
          <div className={styles.calculatorGrid}>
            <div className={styles.inputs}>
              <div className={styles.inputGroup}>
                <label>Home Price</label>
                <div className={styles.inputWrapper}>
                  <span className={styles.prefix}>$</span>
                  <input
                    type="number"
                    value={homePrice}
                    onChange={(e) => setHomePrice(Number(e.target.value))}
                  />
                </div>
                <input
                  type="range"
                  min="50000"
                  max="3000000"
                  step="1000"
                  value={homePrice}
                  onChange={(e) => setHomePrice(Number(e.target.value))}
                  className={styles.slider}
                />
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Down Payment</label>
                  <div className={styles.inputWrapper}>
                    <span className={styles.prefix}>$</span>
                    <input
                      type="number"
                      value={downPayment}
                      onChange={(e) => setDownPayment(Number(e.target.value))}
                    />
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <label>Interest Rate</label>
                  <div className={styles.inputWrapper}>
                    <input
                      type="number"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                    />
                    <span className={styles.suffix}>%</span>
                  </div>
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label>Loan Term (Years)</label>
                <select
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className={styles.select}
                >
                  <option value={30}>30 years</option>
                  <option value={20}>20 years</option>
                  <option value={15}>15 years</option>
                </select>
              </div>
            </div>

            <div className={styles.results}>
              <div className={styles.paymentCard}>
                <h3>Monthly Payment</h3>
                <div className={styles.amount}>
                  ${Math.round(totalMonthlyPayment).toLocaleString()}/mo
                </div>
                <div className={styles.breakdown}>
                  <div className={styles.breakdownItem}>
                    <span>Principal & Interest</span>
                    <span>${Math.round(principalAndInterest).toLocaleString()}</span>
                  </div>
                  <div className={styles.breakdownItem}>
                    <span>Property Taxes</span>
                    <span>$265</span>
                  </div>
                  <div className={styles.breakdownItem}>
                    <span>Homeowners Insurance</span>
                    <span>$132</span>
                  </div>
                </div>
                <Link href="/start" className="btn btn-primary" style={{ width: '100%', marginTop: '24px' }}>
                  Get Pre-approved
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

