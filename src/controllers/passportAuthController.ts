import type { Request, Response, NextFunction } from 'express';
import passport from 'passport';

import {
    createUser,
    findUserByEmail,
} from '../config/passport';

export function showPassportRegisterPage(req: Request, res: Response) {
    res.render('passport-auth/register.ejs', {
        title: 'Passport Register',
    });
}

export function registerPassportUser(req: Request, res: Response) {
    const { email, password } = req.body as {
        email: string;
        password: string;
    };

    const existingUser = findUserByEmail(email);

    if (existingUser) {
        return res.status(409).send('User with this email already exists');
    }

    createUser(email, password);

    res.redirect('/passport-auth/login');
}

export function showPassportLoginPage(req: Request, res: Response) {
    res.render('passport-auth/login.ejs', {
        title: 'Passport Login',
    });
}

export function loginPassportUser(
    req: Request,
    res: Response,
    next: NextFunction
) {
    passport.authenticate(
        'local',
        (err: Error | null, user: Express.User | false) => {
            if (err) {
                return next(err);
            }

            if (!user) {
                return res.status(401).send('Invalid email or password');
            }

            req.logIn(user, (loginErr) => {
                if (loginErr) {
                    return next(loginErr);
                }

                return res.redirect('/protected');
            });
        }
    )(req, res, next);
}

export function logoutPassportUser(
    req: Request,
    res: Response,
    next: NextFunction
) {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        res.send('User logged out successfully.');
    });
}