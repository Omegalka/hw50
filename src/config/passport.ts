import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';

type User = {
    id: number;
    email: string;
    password: string;
};

const users: User[] = [];

passport.use(
    new LocalStrategy(
        {
            usernameField: 'email',
            passwordField: 'password',
        },
        (email, password, done) => {
            const user = users.find((item) => item.email === email);

            if (!user) {
                return done(null, false, {
                    message: 'Incorrect email.',
                });
            }

            if (user.password !== password) {
                return done(null, false, {
                    message: 'Incorrect password.',
                });
            }

            return done(null, user);
        }
    )
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser((id: number, done) => {
    const user = users.find((item) => item.id === id);

    if (!user) {
        return done(null, false);
    }

    done(null, user);
});

export function createUser(email: string, password: string): User | null {
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
        return null;
    }

    const newUser: User = {
        id: users.length + 1,
        email,
        password,
    };

    users.push(newUser);

    return newUser;
}

export function findUserByEmail(email: string): User | undefined {
    return users.find((user) => user.email === email);
}