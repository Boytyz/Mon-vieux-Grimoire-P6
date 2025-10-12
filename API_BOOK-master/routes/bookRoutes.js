import { Router } from "express";
import {
  getAllBooks,
  getBookById,
  getBestRatedBooks,
  createBook,
  updateBook,
  deleteBook,
  addRating,
} from "../controllers/bookController.js";
import upload from "../middlewares/multerMiddleware.js";
import { compressImage } from '../middlewares/sharpMiddleware.js';
import { requireAuth } from '../middlewares/authMiddleware.js'; 

const router = Router();

// Routes PUBLIQUES (pas de requireAuth)
router.get("/bestrating", getBestRatedBooks);
router.get("/", getAllBooks);
router.get("/:id", getBookById);

// Routes PROTÉGÉES (avec requireAuth)
router.put("/:id", requireAuth, upload.single("image"), updateBook);
router.delete("/:id", requireAuth, deleteBook);
router.post("/:id/rating", requireAuth, addRating);
router.post("/", requireAuth, upload.single("image"), compressImage, createBook);

export default router;
