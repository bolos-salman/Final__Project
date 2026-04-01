import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ALL_DATA } from '../Cars/carsData';
import styles from './ItemInfo.module.css';

const ItemInfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const foundItem = ALL_DATA.find(item => item.id === parseInt(id));
    setItem(foundItem);
  }, [id]);

  if (!item) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h2>Item not found</h2>
          <button onClick={() => navigate('/')} className={styles.backButton}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleBack = () => {
    navigate('/');
  };

  const handleBuyClick = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
      navigate('/payout');
    } else {
      navigate('/login');
    }
  };

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      // Update quantity if item already exists
      const updatedCart = cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    } else {
      // Add new item with quantity 1
      const newItem = {
        ...item,
        quantity: 1
      };
      cart.push(newItem);
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  };

  return (
    <div className={styles.container}>
      <button onClick={handleBack} className={styles.backButton}>
        ← Back to Home
      </button>
      
      <div className={styles.itemContainer}>
        <div className={styles.leftSection}>
          <h1 className={styles.itemName}>{item.name}</h1>
          <div className={styles.itemInfo}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Price:</span>
              <span className={styles.infoValue}>{item.displayPrice}</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Make:</span>
              <span className={styles.infoValue}>{item.make}</span>
            </div>
            
            {item.model && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Model:</span>
                <span className={styles.infoValue}>{item.model}</span>
              </div>
            )}
            
            {item.year && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Year:</span>
                <span className={styles.infoValue}>{item.year}</span>
              </div>
            )}
            
            {item.category && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Category:</span>
                <span className={styles.infoValue}>{item.category}</span>
              </div>
            )}
            
            {item.fuelType && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Fuel Type:</span>
                <span className={styles.infoValue}>{item.fuelType}</span>
              </div>
            )}
            
            {item.mileage && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Mileage:</span>
                <span className={styles.infoValue}>{item.mileage}</span>
              </div>
            )}
            
            {item.transmission && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Transmission:</span>
                <span className={styles.infoValue}>{item.transmission}</span>
              </div>
            )}
            
            {item.condition && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Condition:</span>
                <span className={styles.infoValue}>{item.condition}</span>
              </div>
            )}
            
            {item.partNumber && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Part Number:</span>
                <span className={styles.infoValue}>{item.partNumber}</span>
              </div>
            )}
            
            {item.compatibility && item.compatibility.length > 0 && (
              <div className={styles.infoSection}>
                <h3 className={styles.sectionTitle}>Compatibility:</h3>
                <div className={styles.compatibilityList}>
                  {item.compatibility.map((comp, index) => (
                    <div key={index} className={styles.compatibilityItem}>
                      {comp.make} {comp.model} ({comp.yearStart} - {comp.yearEnd})
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {item.description && (
              <div className={styles.infoSection}>
                <h3 className={styles.sectionTitle}>Description:</h3>
                <p className={styles.description}>{item.description}</p>
              </div>
            )}
          </div>
        </div>
        
        <div className={styles.rightSection}>
          <div className={styles.imageContainer}>
            {item.image ? (
              <img 
                src={item.image.startsWith('./') ? item.image.replace('./', '/') : item.image} 
                alt={item.name} 
                className={styles.itemImage} 
              />
            ) : (
              <div className={styles.noImage}>
                <span>No Image Available</span>
              </div>
            )}
          </div>
          
          <button onClick={handleBuyClick} className={styles.buyButton}>
            <span>Buy</span>
          </button>
          
          <button onClick={handleAddToCart} className={styles.addToCartButton}>
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemInfo;
