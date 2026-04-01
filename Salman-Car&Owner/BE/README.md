# Car Parts Selling Platform - Backend

A comprehensive backend API for a car and car parts selling platform built with Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Registration, login, and JWT-based authentication
- **Car Listings**: Create, read, update, delete car listings with advanced filtering
- **Car Parts Listings**: Manage car parts with compatibility information
- **User Profiles**: User management with ratings and listing history
- **Advanced Search**: Filter by make, model, price range, condition, and more
- **Image Upload Support**: Ready for file upload integration
- **RESTful API**: Clean and well-documented API endpoints

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## Installation

1. Clone the repository
2. Navigate to the backend directory:
   ```bash
   cd BE
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

5. Update the `.env` file with your configuration

6. Make sure MongoDB is running on your system

7. Start the server:
   ```bash
   npm run dev
   ```

The server will start on port 5000 (or the port specified in your `.env` file).

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Cars
- `GET /api/cars` - Get all cars with filters
- `GET /api/cars/:id` - Get car by ID
- `POST /api/cars` - Create new car listing
- `PUT /api/cars/:id` - Update car listing
- `DELETE /api/cars/:id` - Delete car listing
- `PATCH /api/cars/:id/sold` - Mark car as sold

### Car Parts
- `GET /api/parts` - Get all parts with filters
- `GET /api/parts/:id` - Get part by ID
- `POST /api/parts` - Create new part listing
- `PUT /api/parts/:id` - Update part listing
- `DELETE /api/parts/:id` - Delete part listing
- `PATCH /api/parts/:id/sold` - Mark part as sold
- `GET /api/parts/categories/list` - Get all categories

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/listings` - Get user's listings
- `GET /api/users/:id` - Get public user profile
- `GET /api/users/:id/listings` - Get user's public listings

## Query Parameters

### Cars Filtering
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `make` - Car make
- `model` - Car model
- `minYear` - Minimum year
- `maxYear` - Maximum year
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `fuelType` - Fuel type (gasoline, diesel, electric, hybrid, other)
- `transmission` - Transmission type (manual, automatic, cvt)
- `condition` - Condition (new, like-new, excellent, good, fair, poor)

### Parts Filtering
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `name` - Part name
- `category` - Part category
- `brand` - Part brand
- `condition` - Condition (new, used, refurbished)
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `make` - Compatible car make
- `model` - Compatible car model

## Data Models

### User
- username, email, password, firstName, lastName
- phone, avatar, role, isVerified, location, bio
- rating (average, count), listings (cars, parts count)

### Car
- make, model, year, price, mileage, fuelType, transmission
- condition, description, images, seller, location
- isSold, views, timestamps

### CarPart
- name, category, brand, partNumber, compatibility
- condition, price, description, images, seller
- quantity, weight, dimensions, warranty, isSold, views, timestamps

## Security Features

- Password hashing with bcrypt
- JWT authentication
- Input validation and sanitization
- Authorization checks for listing modifications
- CORS configuration

## Development

- Use `npm run dev` for development with nodemon
- Use `npm start` for production
- Use `npm test` to run tests

## Next Steps

1. Add image upload functionality
2. Implement email verification
3. Add rating and review system
4. Implement search with Elasticsearch
5. Add caching layer with Redis
6. Set up CI/CD pipeline
