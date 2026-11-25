const express = require('express');
const router = express.Router();
const commentsController = require('../controllers/comments.controller');

router.get('/post/:postId', commentsController.getByPost);
router.post('/', commentsController.create);

module.exports = router;