import { Router } from 'express';

import {
    showRegisterPage,
    registerUser,
    showLoginPage,
    loginUser,
    logoutUser,
    getProfile,
} from '../controllers/authController';

import { verifyJwtToken } from '../middlewares/jwt.middleware';

const router = Router();

router.get('/register', showRegisterPage);
router.post('/register', registerUser);

router.get('/login', showLoginPage);
router.post('/login', loginUser);

router.post('/logout', logoutUser);

router.get('/profile', verifyJwtToken, getProfile);

export default router;