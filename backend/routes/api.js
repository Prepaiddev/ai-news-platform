const express = require('express');
const router = express.Router();
const controller = require('../controllers/mainController');
const authenticateToken = require('../middleware/auth');

// Auth
router.post('/login', controller.login);

// Public Routes
router.get('/articles', controller.getArticles);
router.get('/articles/:slug', controller.getArticleBySlug);
router.get('/categories', controller.getCategories);
router.get('/settings', controller.getSettings);

// Admin Routes (Protected)
router.post('/articles', authenticateToken, controller.createArticle);
router.put('/articles/:id', authenticateToken, controller.updateArticle);
router.delete('/articles/:id', authenticateToken, controller.deleteArticle);
router.put('/settings', authenticateToken, controller.updateSettings);
router.get('/stats', authenticateToken, controller.getStats);

const seoController = require('../controllers/seoController');

// SEO Routes
router.get('/sitemap.xml', seoController.generateSitemap);

module.exports = router;
