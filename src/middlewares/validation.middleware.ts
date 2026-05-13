import type { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

export function validateUserInput(
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (req.method === 'POST' || req.method === 'PUT') {
        const { username, password } = req.body as {
            username?: string;
            password?: string;
        };

        if (!username || !password) {
            return res.status(400).send('Missing required fields: username and password');
        }
    }

    next();
}

export function validateUserId(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const { userId } = req.params;

    if (!userId || Number.isNaN(Number(userId))) {
        return res.status(400).send('User ID must be a valid number');
    }

    next();
}

export function handleValidationErrors(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const result = validationResult(req);

    if (!result.isEmpty()) {
        return res.status(400).json({
            errors: result.array(),
        });
    }

    next();
}