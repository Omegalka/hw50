import { Router } from 'express';

import {
    getArticles,
    postArticles,
    getArticleById,
    putArticleById,
    deleteArticleById,
} from '../controllers/articlesController';

import {
    checkArticleAccess,
    validateArticleId,
} from '../middlewares/access.middleware';

const router = Router();

// Open GET routes for browser checking with EJS
router.get('/', getArticles);
router.get('/:articleId', validateArticleId, getArticleById);

// Protected routes
router.post('/', checkArticleAccess, postArticles);
router.put('/:articleId', checkArticleAccess, validateArticleId, putArticleById);
router.delete('/:articleId', checkArticleAccess, validateArticleId, deleteArticleById);

export default router;