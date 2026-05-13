import { Router } from 'express';

import { getRootRoute } from '../controllers/rootController';

const router = Router();

router.get('/', getRootRoute);

export default router;