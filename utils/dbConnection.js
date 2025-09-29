const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('association_db', 'root', '12345', {
  host: 'localhost',
  dialect: 'mysql',
});

sequelize.authenticate()
  .then(() => console.log('DB connected'))
  .catch(err => console.error('DB connection error:', err));

module.exports = sequelize;
