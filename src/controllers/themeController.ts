import type { Request, Response } from 'express';

export function showThemePage(req: Request, res: Response) {
    res.render('theme/theme.ejs', {
        title: 'Theme Settings',
    });
}

export function saveTheme(req: Request, res: Response) {
    const { theme } = req.body as {
        theme?: string;
    };

    if (!theme) {
        return res.status(400).send('Theme is required');
    }

    if (theme !== 'light' && theme !== 'dark') {
        return res.status(400).send('Theme must be light or dark');
    }

    res.cookie('theme', theme, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.send(`Theme "${theme}" saved in cookies.`);
}