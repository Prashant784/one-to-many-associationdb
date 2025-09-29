const { DataTypes } = require('sequelize');
const sequelize = require('../utils/dbConnection');

const Post = sequelize.define('Post', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: true }
}, { tableName: 'posts', timestamps: false });

module.exports = Post;

