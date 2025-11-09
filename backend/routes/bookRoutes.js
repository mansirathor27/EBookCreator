const express = require('express');
const { protect } = require('../middlewares/authMiddleware');
const { createBook, getBooks,  updateBook, deleteBook, updateBookCover, getBooksById } = require('../controllers/bookController');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();


router.use(protect);
router.route("/").post(createBook).get(getBooks);
router.route("/:id").get(getBooksById).put(updateBook).delete(deleteBook);
router.route("/cover/:id").put(upload, updateBookCover);

module.exports = router;
