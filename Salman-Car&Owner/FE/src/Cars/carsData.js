// Car data as constants - can be filtered and searched
export const CARS_DATA = [
    {
    id: 1112,
    name: 'Chevy Corvette C8 Zr1-x 2026',
    price: 300000,
    displayPrice: '$300,000',
    make: 'Chevy',
    model: 'Corvette',
    year: 2026,
    category: 'Super Car',
    fuelType: 'gasoline',
    transmission: 'automatic',
    condition: 'New',
    mileage: null,
    color: 'Green',
    description: 'The fastest production car, 5.5 liter, twin-turbo hybrid v8 1,260 HP.',
    image: './assets/images/3WFD3TZUHFA3TMNTJPJSCLSIGM.avif',
    type: 'car'
  },
  {
    id: 2,
    name: 'Ferrari 812 Superfast',
    price: 600000,
    displayPrice: '$600,000',
    make: 'Ferrari',
    model: 'Superfast',
    year: 2021,
    category: 'GT',
    fuelType: 'gasoline',
    transmission: 'automatic',
    condition: 'New',
    mileage: null,
    color: 'Red',
    description: 'The greatest italian car, 6.5 liter 800HP V12 real wheel drive grand tourer.',
    image: './assets/images/ferrari_812_superfast_5k-HD.jpg',
    type: 'car'
  },
  {
    id: 3,
    name: 'Chevy Camaro SuperSport 2024',
    price: 45000,
    displayPrice: '$70,000',
    make: 'Chevy',
    model: 'Camaro',
    year: 2024,
    category: 'Muscle',
    fuelType: 'gasoline',
    transmission: 'automatic',
    condition: 'excellent',
    mileage: 12000,
    color: 'black',
    description: 'Good condition american muslce car, 6.2 liter front engine, V8 powerd, 500 HP muscle.',
    image: './assets/images/chevrolet-camaro-ss-3840x2160-13231.jpeg',
    type: 'car'
  },
  {
    id: 4,
    name: 'Ford Mustang 1969',
    price: 35000,
    displayPrice: '$35,000',
    make: 'Ford',
    model: 'Mustang',
    year: 2022,
    category: 'sports',
    fuelType: 'gasoline',
    transmission: 'manual',
    condition: 'excellent',
    mileage: 12000,
    color: 'black',
    description: 'Powerful Ford Mustang in pristine condition.',
    image: './assets/images/1969-ringbrothers-3840x2160-24457.jpg',
    type: 'car'
  },
  {
    id: 5,
    name: 'Chevy Camaro RS 1991',
    price: 40000,
    displayPrice: '$40,000',
    make: 'Chevy',
    model: 'Camaro',
    year: 1991,
    category: 'muscle',
    fuelType: 'gasoline',
    transmission: 'automatic',
    condition: 'excellent',
    mileage: 5000,
    color: 'yellow',
    description: 'retro camaro.',
    image: './assets/images/yellowCamaroV6.jpg',
    type: 'car'
  },
  {
    id: 6,
    name: 'Ferrari 458 italia 2011',
    price: 200000,
    displayPrice: '$200,000',
    make: 'Ferrari',
    model: '458 italia',
    year: 2011,
    category: 'super car',
    fuelType: 'gasoline',
    transmission: 'automatic',
    condition: 'excellent',
    mileage: 18000,
    color: 'red',
    description: 'great ferrari mid engine super car of the 2000s.',
    image: './assets/images/thumb-1920-475953.jpg',
    type: 'car'
  },
    {
    id: 1000,
    name: 'Porsche 911 GT3 RS 2024',
    price: 400000,
    displayPrice: '$400,000',
    make: 'Porsche',
    model: '911',
    year: 2024,
    category: 'sports car',
    fuelType: 'gasoline',
    transmission: 'automatic',
    condition: 'New',
    mileage: null,
    color: 'red',
    description: 'Great road track car, n/a 4.0 500 HP inline six.',
    image: './assets/images/Porche_911_GT3_RS_parked_on_racetrack_wallpaper_desktop_1.jpg',
    type: 'car'
  },
    {
    id: 1,
    name: 'Toyota Camry 2022',
    price: 30000,
    displayPrice: '$30,000',
    make: 'Toyota',
    model: 'Camry',
    year: 2022,
    category: 'sedan',
    fuelType: 'gasoline',
    transmission: 'automatic',
    condition: 'excellent',
    mileage: 15000,
    color: 'silver',
    description: 'Excellent condition Toyota Camry with low mileage and full service history.',
    image: './assets/images/2022-Toyota-Camry-facelift-Malaysia-1-1.jpg',
    type: 'car'
  }
];

// Car parts data
export const PARTS_DATA = [
  {
    id: 101,
    name: 'Skdoda Coilovers',
    price: 450,
    displayPrice: '$450',
    make: 'Bosch',
    partNumber: 'ECM-12345',
    category: 'engine',
    condition: 'refurbished',
    compatibility: [
      { make: 'Toyota', model: 'Camry', yearStart: 2018, yearEnd: 2022 },
      { make: 'Honda', model: 'Civic', yearStart: 2016, yearEnd: 2021 }
    ],
    description: 'Refurbished engine control module compatible with multiple Toyota and Honda models.',
    image: './assets/images/48-231954_1__01654.jpg',
    type: 'part'
  },
  {
    id: 102,
    name: 'VW Brake Pad Set',
    price: 120,
    displayPrice: '$120',
    make: 'Brembo',
    partNumber: 'BP-SET-678',
    category: 'brakes',
    condition: 'new',
    compatibility: [
      { make: 'VW', model: 'All', yearStart: 2015, yearEnd: 2022 }
    ],
    description: 'High-performance brake pad set for VW vehicles.',
    image: './assets/images/images.jpg',
    type: 'part'
  },
  {
    id: 103,
    name: 'Seat Headlights',
    price: 280,
    displayPrice: '$280',
    make: 'Philips',
    partNumber: 'HLA-123',
    category: 'lights',
    condition: 'new',
    compatibility: [
      { make: 'BMW', model: '3 Series', yearStart: 2019, yearEnd: 2023 },
      { make: 'Mercedes-Benz', model: 'C-Class', yearStart: 2019, yearEnd: 2022 }
    ],
    description: 'Universal LED headlight assembly fits BMW 3 Series and Mercedes C-Class.',
    image: './assets/images/5FC941774.jpg',
    type: 'part'
  },
  {
    id: 104,
    name: 'Alfa Romeo Airfilter',
    price: 35,
    displayPrice: '$35',
    make: 'K&N',
    partNumber: 'AF-356',
    category: 'engine',
    condition: 'new',
    compatibility: [
      { make: 'Toyota', model: 'Camry', yearStart: 2015, yearEnd: 2022 },
      { make: 'Honda', model: 'Civic', yearStart: 2015, yearEnd: 2021 },
      { make: 'Ford', model: 'Mustang', yearStart: 2018, yearEnd: 2022 }
    ],
    description: 'High-flow performance air filter for multiple applications.',
    image: './assets/images/69-9900TS_1.webp',
    type: 'part'
  }
];

// Combined data for filtering
export const ALL_DATA = [...CARS_DATA, ...PARTS_DATA];

// Filter functions
export const filterData = (data, filters) => {
  return data.filter(item => {
    let matches = true;
    
    // Filter by type (car or part)
    if (filters.type) {
      matches = matches && item.type === filters.type;
    }
    
    // Search by name/make/model
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      matches = matches && (
        (item.name && item.name.toLowerCase().includes(searchLower)) ||
        (item.make && item.make.toLowerCase().includes(searchLower)) ||
        (item.model && item.model.toLowerCase().includes(searchLower)) ||
        (item.description && item.description.toLowerCase().includes(searchLower))
      );
    }
    
    // Filter by make
    if (filters.make) {
      matches = matches && item.make === filters.make;
    }
    
    // Filter by category
    if (filters.category) {
      matches = matches && item.category === filters.category;
    }
    
    // Filter by fuel type
    if (filters.fuelType) {
      matches = matches && item.fuelType === filters.fuelType;
    }
    
    // Filter by price range
    if (filters.minPrice) {
      matches = matches && item.price >= filters.minPrice;
    }
    if (filters.maxPrice) {
      matches = matches && item.price <= filters.maxPrice;
    }
    
    // Filter by year range
    if (filters.minYear) {
      matches = matches && item.year >= filters.minYear;
    }
    if (filters.maxYear) {
      matches = matches && item.year <= filters.maxYear;
    }
    
    return matches;
  });
};

// Get unique values for filters
export const getFilterOptions = (data) => {
  const makes = [...new Set(data.filter(item => item.make).map(item => item.make))];
  const categories = [...new Set(data.filter(item => item.category).map(item => item.category))];
  const fuelTypes = [...new Set(data.filter(item => item.fuelType).map(item => item.fuelType))];
  const years = [...new Set(data.filter(item => item.year).map(item => item.year))].sort((a, b) => b - a);
  
  return {
    makes,
    categories,
    fuelTypes,
    years
  };
};
