import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const JWT_SECRET = 'my_secret_key';

type JwtPayload = {
    id: number;
    username: string;
};

export function verifyJwtToken(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).send('Access denied. No JWT token provided.');
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

        req.user = {
            id: decoded.id,
            email: decoded.username,
            password: '',
        };

        next();
    } catch (error) {
        return res.status(403).send('Invalid or expired JWT token.');
    }
}