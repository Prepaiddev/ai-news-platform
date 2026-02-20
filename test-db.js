const { Sequelize } = require('sequelize');
require('dotenv').config();

console.log('----------------------------------------------------');
console.log('Testing Connection to Remote MySQL (DirectAdmin)...');
console.log(`Host: ${process.env.DB_HOST}`);
console.log(`User: ${process.env.DB_USER}`);
console.log(`Database: ${process.env.DB_NAME}`);
console.log('----------------------------------------------------');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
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

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ SUCCESS: Connection has been established successfully.');
    console.log('Your backend can now talk to the DirectAdmin database.');
    process.exit(0);
  } catch (error) {
    console.error('❌ FAILED: Unable to connect to the database.');
    console.error('Error Details:', error.message);
    
    if (error.original && error.original.code === 'ECONNREFUSED') {
      console.log('\nPossible Fixes:');
      console.log('1. Check if the DB_HOST is correct (use IP address if domain fails).');
      console.log('2. Ensure "Remote MySQL" is enabled in DirectAdmin for your IP.');
      console.log('   - Go to DirectAdmin -> Remote MySQL');
      console.log('   - Add your current IP address (or % for temporary testing).');
    } else if (error.original && error.original.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('\nPossible Fixes:');
      console.log('1. Check your DB_USER and DB_PASSWORD in the .env file.');
      console.log('2. Ensure the user is assigned to the database in DirectAdmin.');
    }
    process.exit(1);
  }
}

testConnection();
