
const { User, Post } = require('../models');


exports.createPost = async (req, res) => {
  try {
    const { userId, title, content } = req.body;
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const post = await Post.create({ userId, title, content });
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({ include: User });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
