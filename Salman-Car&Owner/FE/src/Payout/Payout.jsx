import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Payout.module.css';

const Payout = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  return (
    <div className={styles.container}>
      <button onClick={handleBack} className={styles.backButton}>
        ← Back
      </button>
      
      <div className={styles.payoutContainer}>
        <h1 className={styles.title}>Payout Information</h1>
        
        <div className={styles.formContainer}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Field 1</label>
            <input 
              type="text" 
              className={styles.input} 
              placeholder=""
            />
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label}>Field 2</label>
            <input 
              type="text" 
              className={styles.input} 
              placeholder=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payout;
