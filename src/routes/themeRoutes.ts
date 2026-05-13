import { Router } from 'express';

import {
    showThemePage,
    saveTheme,
} from '../controllers/themeController';

const router = Router();

router.get('/', showThemePage);
router.post('/', saveTheme);

export default router;