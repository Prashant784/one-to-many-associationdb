
const User = require("./user");
const Post = require("./post");

// Associations
User.hasMany(Post, {
  foreignKey: "userId",
  onDelete: "CASCADE"  
});

Post.belongsTo(User, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});

module.exports = { User, Post };
