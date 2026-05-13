import { Router } from 'express';

import { ensureAuthenticated } from '../middlewares/passport.middleware';

const router = Router();

router.get('/', ensureAuthenticated, (req, res) => {
    res.send(`Protected route. You are logged in as ${req.user?.email}`);
});

export default router;