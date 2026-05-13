import type { Request, Response, NextFunction } from 'express';

function basicAuth(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).send('Access denied. No credentials sent.');
    }

    next();
}

export default basicAuth;