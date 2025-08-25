require('dotenv').config();   
require('ts-node/register');
const config = require('./src/config/config.ts');

module.exports = {
  development: {
    ...config.config.development.db,
    dialect: 'postgres', // ✅ explicitly added here
  },
  production: {
    ...config.config.production.db,
    dialect: 'postgres',
  },
};
