const sequelize = require('../config/database');
const User = require('./User');
const Car = require('./Car');
const CarPart = require('./CarPart');

// Define associations
User.hasMany(Car, { foreignKey: 'sellerId', as: 'cars' });
Car.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });

User.hasMany(CarPart, { foreignKey: 'sellerId', as: 'carParts' });
CarPart.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });

// Export models and sequelize instance
module.exports = {
  sequelize,
  User,
  Car,
  CarPart
};
