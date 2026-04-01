import React from 'react';
import Cars from '../Cars/Cars';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.homeContainer}>
      <Cars />
    </div>
  );
};

export default Home;
