import { Router } from 'express';

import {
    getMongoProducts,
    getMongoProductsJson,
    insertOneProduct,
    insertManyProducts,
    updateOneProduct,
    updateManyProducts,
    replaceOneProduct,
    deleteOneProduct,
    deleteManyProducts,
    getProductsWithCursor,
    getProductsCursorPage,
    getProductsStats,
    getProductsStatsPage,
} from '../controllers/mongoProductsController';

const router = Router();

router.get('/', getMongoProducts);

router.get('/json', getMongoProductsJson);

router.post('/insert-one', insertOneProduct);

router.post('/insert-many', insertManyProducts);

router.patch('/update-one/:id', updateOneProduct);

router.patch('/update-many', updateManyProducts);

router.put('/replace-one/:id', replaceOneProduct);

router.delete('/delete-one/:id', deleteOneProduct);

router.delete('/delete-many', deleteManyProducts);

router.get('/cursor', getProductsWithCursor);

router.get('/cursor-page', getProductsCursorPage);

router.get('/stats', getProductsStats);

router.get('/stats-page', getProductsStatsPage);

export default router;