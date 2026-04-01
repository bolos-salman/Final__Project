import React, { useState, useMemo } from 'react';
import CarCard from '../CarCard/CarCard';
import styles from './Cars.module.css';
import { ALL_DATA, filterData, getFilterOptions } from './carsData';

const Cars = () => {
  const [filters, setFilters] = useState({
    search: '',
    type: 'car', // Default to showing only cars
    make: '',
    category: '',
    fuelType: '',
    minPrice: '',
    maxPrice: '',
    minYear: '',
    maxYear: ''
  });

  const [showFilterPopup, setShowFilterPopup] = useState(false);

  const filterOptions = useMemo(() => getFilterOptions(ALL_DATA), []);

  const filteredData = useMemo(() => {
    return filterData(ALL_DATA, filters);
  }, [filters]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      type: '',
      make: '',
      category: '',
      fuelType: '',
      minPrice: '',
      maxPrice: '',
      minYear: '',
      maxYear: ''
    });
    setShowFilterPopup(false);
  };

  return (
    <div className={styles.carsContainer}>
      {/* Search Section */}
      <div className={styles.searchSection}>
        <div className={styles.searchRow}>
          <div className={styles.searchInputContainer}>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search cars/parts..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>
        
          <button 
            className={styles.filterButton}
            onClick={() => setShowFilterPopup(true)}
          >
            <span>Filter</span>
          </button>
        </div>

        {filteredData.length === 0 && (
          <div className={styles.noResults}>
            <h4>No results found</h4>
          </div>
        )}
      </div>

      {/* Filter Popup */}
      {showFilterPopup && (
        <div className={styles.filterPopup}>
          <div className={styles.filterPopupContent}>
            <div className={styles.filterPopupHeader}>
              <h3><span className={styles.filterTextBlack}>Filter</span> <span className={styles.filterTextYellow}>Cars/Parts</span></h3>
              <button 
                className={styles.closePopup}
                onClick={() => setShowFilterPopup(false)}
              >
                
              </button>
            </div>

            <div className={styles.filtersGrid}>
              {/* Type Filter */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Type</label>
                <select
                  className={styles.filterSelect}
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="">All Types</option>
                  <option value="car">Cars</option>
                  <option value="part">Parts</option>
                </select>
              </div>

              {/* Make Filter */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Make</label>
                <select
                  className={styles.filterSelect}
                  value={filters.make}
                  onChange={(e) => handleFilterChange('make', e.target.value)}
                >
                  <option value="">All Makes</option>
                  {filterOptions.makes.map(make => (
                    <option key={make} value={make}>{make}</option>
                  ))}
                </select>
              </div>

              {/* Fuel Type Filter */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Fuel Type</label>
                <select
                  className={styles.filterSelect}
                  value={filters.fuelType}
                  onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                >
                  <option value="">All Fuel Types</option>
                  {filterOptions.fuelTypes.map(fuelType => (
                    <option key={fuelType} value={fuelType}>{fuelType}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Min Price</label>
                <input
                  type="number"
                  className={styles.filterInput}
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                />
              </div>

              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Max Price</label>
                <input
                  type="number"
                  className={styles.filterInput}
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                />
              </div>

              {/* Year Range */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Min Year</label>
                <select
                  className={styles.filterSelect}
                  value={filters.minYear}
                  onChange={(e) => handleFilterChange('minYear', e.target.value)}
                >
                  <option value="">Min Year</option>
                  {filterOptions.years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Max Year</label>
                <select
                  className={styles.filterSelect}
                  value={filters.maxYear}
                  onChange={(e) => handleFilterChange('maxYear', e.target.value)}
                >
                  <option value="">Max Year</option>
                  {filterOptions.years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.filterActions}>
              <button className={styles.clearFiltersBtn} onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results Section */}
      <div className={styles.resultsSection}>
        <div className={styles.carsGrid}>
          {filteredData.map((item) => (
            <CarCard key={item.id} car={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cars;
