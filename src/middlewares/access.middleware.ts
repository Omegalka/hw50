import type { Request, Response, NextFunction } from 'express';

export function checkArticleAccess(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const accessHeader = req.headers['x-access'];

    if (!accessHeader) {
        return res.status(403).send('Access denied. No access rights provided.');
    }

    next();
}

export function validateArticleId(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const { articleId } = req.params;

    if (!articleId || Number.isNaN(Number(articleId))) {
        return res.status(400).send('Article ID must be a valid number');
    }

    next();
}