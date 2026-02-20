const { Article, Category, RSSSource, Setting, Log, User, sequelize } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Auth
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
  res.json({ token });
};

// Articles
exports.getArticles = async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  const offset = (page - 1) * limit;
  const where = status ? { status } : {};
  
  const { count, rows } = await Article.findAndCountAll({
    where,
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['created_at', 'DESC']],
    include: [{ model: Category, attributes: ['name', 'slug'] }]
  });
  
  res.json({ total: count, articles: rows });
};

exports.getArticleBySlug = async (req, res) => {
  const article = await Article.findOne({
    where: { slug: req.params.slug },
    include: [Category]
  });
  if (!article) return res.status(404).json({ error: 'Not found' });
  res.json(article);
};

exports.createArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.json(article);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateArticle = async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) return res.status(404).json({ error: 'Not found' });
    await article.update(req.body);
    res.json(article);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteArticle = async (req, res) => {
  try {
    await Article.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Categories
exports.getCategories = async (req, res) => {
  const categories = await Category.findAll();
  res.json(categories);
};

// Settings
exports.getSettings = async (req, res) => {
  let settings = await Setting.findOne();
  if (!settings) {
      settings = await Setting.create({ site_name: 'My AI News' });
  }
  res.json(settings);
};

exports.updateSettings = async (req, res) => {
  let settings = await Setting.findOne();
  if (!settings) {
      settings = await Setting.create(req.body);
  } else {
      await settings.update(req.body);
  }
  res.json(settings);
};

// Stats
exports.getStats = async (req, res) => {
    const totalArticles = await Article.count();
    const publishedArticles = await Article.count({ where: { status: 'published' } });
    const draftArticles = await Article.count({ where: { status: 'draft' } });
    const users = await User.count();
    
    res.json({
        totalArticles,
        publishedArticles,
        draftArticles,
        users
    });
};
