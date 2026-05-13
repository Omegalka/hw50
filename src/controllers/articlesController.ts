import type { Request, Response } from 'express';

type Article = {
    id: number;
    title: string;
    author: string;
    content: string;
};

const articles: Article[] = [
    {
        id: 1,
        title: 'First Article',
        author: 'Alex',
        content: 'This is the content of the first article.',
    },
    {
        id: 2,
        title: 'Second Article',
        author: 'Maria',
        content: 'This is the content of the second article.',
    },
    {
        id: 3,
        title: 'Third Article',
        author: 'John',
        content: 'This is the content of the third article.',
    },
];

export function getArticles(req: Request, res: Response) {
    res.render('articles/articles.ejs', {
        title: 'Articles List',
        articles,
    });
}

export function postArticles(req: Request, res: Response) {
    res.send('Post articles route');
}

export function getArticleById(req: Request, res: Response) {
    const { articleId } = req.params;

    const article = articles.find((item) => item.id === Number(articleId));

    if (!article) {
        return res.status(404).send(`Article with ID ${articleId} not found`);
    }

    res.render('articles/articleDetails.ejs', {
        title: 'Article Details',
        article,
    });
}

export function putArticleById(req: Request, res: Response) {
    const { articleId } = req.params;

    res.send(`Put article by Id route: ${articleId}`);
}

export function deleteArticleById(req: Request, res: Response) {
    const { articleId } = req.params;

    res.send(`Delete article by Id route: ${articleId}`);
}