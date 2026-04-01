import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Auth.module.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple authentication simulation
    if (formData.email && formData.password) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', formData.email);
      navigate('/');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.authContainer}>
        <h1 className={styles.title}>Login</h1>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
              placeholder="Email"
              required
            />
          </div>
          
          <div className={styles.formGroup}>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={styles.input}
              placeholder="Password"
              required
            />
          </div>
          
          <button type="submit" className={styles.submitButton}>
            Login
          </button>
        </form>
        
        <div className={styles.switchAuth}>
          <span>Don't have an account? </span>
          <button onClick={() => navigate('/signup')} className={styles.linkButton}>
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
