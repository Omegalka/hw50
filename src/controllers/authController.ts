import type { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import { JWT_SECRET } from '../middlewares/jwt.middleware';

type JwtUser = {
    id: number;
    username: string;
    password: string;
};

const users: JwtUser[] = [];

export function showRegisterPage(req: Request, res: Response) {
    res.render('auth/register.ejs', {
        title: 'Register',
    });
}

export function registerUser(req: Request, res: Response) {
    const { username, password } = req.body as {
        username?: string;
        password?: string;
    };

    if (!username || !password) {
        return res.status(400).send('Missing required fields: username and password');
    }

    const existingUser = users.find((user) => user.username === username);

    if (existingUser) {
        return res.status(409).send('User already exists');
    }

    const newUser: JwtUser = {
        id: users.length + 1,
        username,
        password,
    };

    users.push(newUser);

    const token = jwt.sign(
        {
            id: newUser.id,
            username: newUser.username,
        },
        JWT_SECRET,
        {
            expiresIn: '1h',
        }
    );

    res.cookie('token', token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000,
    });

    res.send('User registered successfully. JWT token saved in cookies.');
}

export function showLoginPage(req: Request, res: Response) {
    res.render('auth/login.ejs', {
        title: 'Login',
    });
}

export function loginUser(req: Request, res: Response) {
    const { username, password } = req.body as {
        username?: string;
        password?: string;
    };

    if (!username || !password) {
        return res.status(400).send('Missing required fields: username and password');
    }

    const user = users.find(
        (item) => item.username === username && item.password === password
    );

    if (!user) {
        return res.status(401).send('Invalid username or password');
    }

    const token = jwt.sign(
        {
            id: user.id,
            username: user.username,
        },
        JWT_SECRET,
        {
            expiresIn: '1h',
        }
    );

    res.cookie('token', token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000,
    });

    res.send('User logged in successfully. JWT token saved in cookies.');
}

export function logoutUser(req: Request, res: Response) {
    res.clearCookie('token');
    res.send('User logged out successfully.');
}

export function getProfile(req: Request, res: Response) {
    const user = req.user as { username?: string } | undefined;

    res.send(`Protected profile route. Hello, ${user?.username || 'user'}`);
}