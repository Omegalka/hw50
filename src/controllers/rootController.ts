import type { Request, Response } from 'express';

export function getRootRoute(req: Request, res: Response) {
    res.send('Get root route');
}