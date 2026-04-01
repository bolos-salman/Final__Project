import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './CarCard.module.css';

const CarCard = ({ car }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/item/${car.id}`);
  };

  return (
    <div className={styles.carCard} onClick={handleClick}>
      {car.image ? (
        <img 
          src={car.image} 
          alt={car.name}
          className={styles.carImage}
        />
      ) : (
        <div className={styles.carImagePlaceholder}>
          <span className={styles.imageText}>Car Image</span>
        </div>
      )}
      <div className={styles.carInfo}>
        <h3 className={styles.carName}>{car.name}</h3>
        <p className={styles.carPrice}>{car.displayPrice}</p>
      </div>
    </div>
  );
};

export default CarCard;
