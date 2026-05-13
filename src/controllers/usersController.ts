import type { Request, Response } from 'express';

type User = {
    id: number;
    username: string;
    email: string;
    role: string;
};

const users: User[] = [
    {
        id: 1,
        username: 'Alex',
        email: 'alex@example.com',
        role: 'Admin',
    },
    {
        id: 2,
        username: 'Maria',
        email: 'maria@example.com',
        role: 'User',
    },
    {
        id: 3,
        username: 'John',
        email: 'john@example.com',
        role: 'Editor',
    },
];

export function getUsers(req: Request, res: Response) {
    res.render('users/users.pug', {
        title: 'Users List',
        users,
    });
}

export function postUsers(req: Request, res: Response) {
    res.send('Post users route');
}

export function getUserById(req: Request, res: Response) {
    const { userId } = req.params;

    const user = users.find((item) => item.id === Number(userId));

    if (!user) {
        return res.status(404).send(`User with ID ${userId} not found`);
    }

    res.render('users/userDetails.pug', {
        title: 'User Details',
        user,
    });
}

export function putUserById(req: Request, res: Response) {
    const { userId } = req.params;

    res.send(`Put user by Id route: ${userId}`);
}

export function deleteUserById(req: Request, res: Response) {
    const { userId } = req.params;

    res.send(`Delete user by Id route: ${userId}`);
}