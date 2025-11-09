const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { generateOutline, generateChapterContent } = require('../controllers/aiController');

router.use(protect);

router.post('/generate-outline',generateOutline);
router.post('/generate-chapter-content',generateChapterContent);
module.exports = router;
