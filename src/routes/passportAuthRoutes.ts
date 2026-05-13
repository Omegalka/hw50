import { Router } from 'express';

import {
    showPassportRegisterPage,
    registerPassportUser,
    showPassportLoginPage,
    loginPassportUser,
    logoutPassportUser,
} from '../controllers/passportAuthController';

import { authValidation } from '../validators/auth.validator';
import { handleValidationErrors } from '../middlewares/validation.middleware';

const router = Router();

router.get('/register', showPassportRegisterPage);

router.post(
    '/register',
    authValidation,
    handleValidationErrors,
    registerPassportUser
);

router.get('/login', showPassportLoginPage);

router.post(
    '/login',
    authValidation,
    handleValidationErrors,
    loginPassportUser
);

router.post('/logout', logoutPassportUser);

export default router;