import type { Request, Response, NextFunction } from 'express';

function logRequests(req: Request, res: Response, next: NextFunction) {
    console.log(`${new Date().toISOString()} - ${req.method} request to ${req.url}`);
    next();
}

export default logRequests;