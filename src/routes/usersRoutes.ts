import { Router } from 'express';

import {
    getUsers,
    postUsers,
    getUserById,
    putUserById,
    deleteUserById,
} from '../controllers/usersController';

import basicAuth from '../middlewares/auth.middleware';

import {
    validateUserInput,
    validateUserId,
} from '../middlewares/validation.middleware';

const router = Router();

// Open GET routes for browser checking with PUG
router.get('/', getUsers);
router.get('/:userId', validateUserId, getUserById);

// Protected routes
router.post('/', basicAuth, validateUserInput, postUsers);
router.put('/:userId', basicAuth, validateUserId, validateUserInput, putUserById);
router.delete('/:userId', basicAuth, validateUserId, deleteUserById);

export default router;