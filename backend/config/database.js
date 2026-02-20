const { Sequelize } = require('sequelize');
require('dotenv').config();

// Determine environment
const isProduction = process.env.NODE_ENV === 'production';
const useSQLite = process.env.DB_DIALECT === 'sqlite';

let sequelize;

if (useSQLite) {
  console.log('Using SQLite database for local development/preview.');
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
  });
} else {
  // Production or MySQL Development
  console.log(`Using MySQL database at ${process.env.DB_HOST}`);
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST || 'localhost',
      dialect: 'mysql',
      logging: false,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      }
    }
  );
}

module.exports = sequelize;
