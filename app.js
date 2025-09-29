const express = require('express');
const cors = require('cors');
const sequelize = require('./utils/dbConnection');
const { User, Post } = require('./models');
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api', userRoutes);
app.use('/api', postRoutes);


sequelize.sync({ alter: true })
  .then(() => {
    console.log('✅ Tables synced');
    app.listen(3000, () => console.log(' Server running at http://localhost:3000'));
  })
  .catch(err => console.error('DB sync error:', err));

