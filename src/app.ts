import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import passport from 'passport';
import dotenv from 'dotenv';

import './config/passport';
import { connectToMongoDB } from './config/database';

import rootRoutes from './routes/rootRoutes';
import usersRoutes from './routes/usersRoutes';
import articlesRoutes from './routes/articlesRoutes';
import authRoutes from './routes/authRoutes';
import themeRoutes from './routes/themeRoutes';
import passportAuthRoutes from './routes/passportAuthRoutes';
import protectedRoutes from './routes/protectedRoutes';
import mongoProductsRoutes from './routes/mongoProductsRoutes';

import logRequests from './middlewares/logger.middleware';
import errorHandler from './middlewares/error.middleware';

dotenv.config();

connectToMongoDB();

const app = express();

app.use(express.text());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
    session({
        secret: 'passport_session_secret',
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: false,
            maxAge: 24 * 60 * 60 * 1000,
        },
    })
);

app.use(passport.initialize());
app.use(passport.session());

app.use(express.static(path.join(process.cwd(), 'public')));

app.set('views', path.join(process.cwd(), 'views'));

app.use((req: Request, res: Response, next: NextFunction) => {
    res.locals.theme = req.cookies.theme || 'light';
    res.locals.token = req.cookies.token || null;
    res.locals.currentUser = req.user || null;
    next();
});

app.use(logRequests);

app.use('/', rootRoutes);
app.use('/users', usersRoutes);
app.use('/articles', articlesRoutes);
app.use('/auth', authRoutes);
app.use('/theme', themeRoutes);
app.use('/passport-auth', passportAuthRoutes);
app.use('/protected', protectedRoutes);
app.use('/mongo-products', mongoProductsRoutes);

app.use(errorHandler);

export default app;