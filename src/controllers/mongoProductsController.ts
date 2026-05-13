import type { Request, Response, NextFunction } from 'express';

import { Product } from '../models/Product';

export async function getMongoProducts(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const products = await Product.find(
            {},
            {
                name: 1,
                price: 1,
                category: 1,
                description: 1,
            }
        ).lean();

        res.render('mongo-products/products.ejs', {
            title: 'MongoDB Products',
            products,
        });
    } catch (error) {
        next(error);
    }
}

export async function getMongoProductsJson(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const products = await Product.find(
            {},
            {
                name: 1,
                price: 1,
                category: 1,
                description: 1,
            }
        ).lean();

        res.status(200).json({
            message: 'Products received successfully',
            count: products.length,
            data: products,
        });
    } catch (error) {
        next(error);
    }
}

export async function insertOneProduct(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { name, price, category, description } = req.body;

        const product = await Product.create({
            name,
            price,
            category,
            description,
        });

        res.status(201).json({
            message: 'One product inserted successfully',
            data: product,
        });
    } catch (error) {
        next(error);
    }
}

export async function insertManyProducts(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { products } = req.body;

        if (!Array.isArray(products)) {
            return res.status(400).json({
                message: 'Products must be an array',
            });
        }

        const insertedProducts = await Product.insertMany(products);

        res.status(201).json({
            message: 'Many products inserted successfully',
            insertedCount: insertedProducts.length,
            data: insertedProducts,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateOneProduct(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const result = await Product.updateOne(
            { _id: id },
            { $set: updateData }
        );

        res.status(200).json({
            message: 'One product updated successfully',
            matchedCount: result.matchedCount,
            modifiedCount: result.modifiedCount,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateManyProducts(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { category, updateData } = req.body;

        if (!category || !updateData) {
            return res.status(400).json({
                message: 'Category and updateData are required',
            });
        }

        const result = await Product.updateMany(
            { category },
            { $set: updateData }
        );

        res.status(200).json({
            message: 'Many products updated successfully',
            matchedCount: result.matchedCount,
            modifiedCount: result.modifiedCount,
        });
    } catch (error) {
        next(error);
    }
}

export async function replaceOneProduct(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;
        const { name, price, category, description } = req.body;

        const result = await Product.replaceOne(
            { _id: id },
            {
                name,
                price,
                category,
                description,
            }
        );

        res.status(200).json({
            message: 'One product replaced successfully',
            matchedCount: result.matchedCount,
            modifiedCount: result.modifiedCount,
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteOneProduct(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { id } = req.params;

        const result = await Product.deleteOne({ _id: id });

        res.status(200).json({
            message: 'One product deleted successfully',
            deletedCount: result.deletedCount,
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteManyProducts(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const { category } = req.body;

        if (!category) {
            return res.status(400).json({
                message: 'Category is required',
            });
        }

        const result = await Product.deleteMany({ category });

        res.status(200).json({
            message: 'Many products deleted successfully',
            deletedCount: result.deletedCount,
        });
    } catch (error) {
        next(error);
    }
}

export async function getProductsWithCursor(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const cursor = Product.find(
            {},
            {
                name: 1,
                price: 1,
                category: 1,
                description: 1,
            }
        ).cursor();

        const products = [];

        for await (const product of cursor) {
            products.push({
                id: product._id,
                name: product.name,
                price: product.price,
                category: product.category,
                description: product.description,
            });
        }

        res.status(200).json({
            message: 'Products received successfully using cursor',
            count: products.length,
            data: products,
        });
    } catch (error) {
        next(error);
    }
}

export async function getProductsCursorPage(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const cursor = Product.find(
            {},
            {
                name: 1,
                price: 1,
                category: 1,
                description: 1,
            }
        ).cursor();

        const products = [];

        for await (const product of cursor) {
            products.push({
                id: product._id,
                name: product.name,
                price: product.price,
                category: product.category,
                description: product.description,
            });
        }

        res.render('mongo-products/cursor-products.ejs', {
            title: 'MongoDB Products Cursor',
            products,
        });
    } catch (error) {
        next(error);
    }
}

export async function getProductsStats(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const stats = await Product.aggregate([
            {
                $group: {
                    _id: '$category',
                    productsCount: { $sum: 1 },
                    averagePrice: { $avg: '$price' },
                    totalPrice: { $sum: '$price' },
                    minPrice: { $min: '$price' },
                    maxPrice: { $max: '$price' },
                },
            },
            {
                $project: {
                    _id: 0,
                    category: '$_id',
                    productsCount: 1,
                    averagePrice: { $round: ['$averagePrice', 2] },
                    totalPrice: 1,
                    minPrice: 1,
                    maxPrice: 1,
                },
            },
            {
                $sort: {
                    productsCount: -1,
                },
            },
        ]);

        res.status(200).json({
            message: 'Product statistics received successfully',
            data: stats,
        });
    } catch (error) {
        next(error);
    }
}

export async function getProductsStatsPage(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const stats = await Product.aggregate([
            {
                $group: {
                    _id: '$category',
                    productsCount: { $sum: 1 },
                    averagePrice: { $avg: '$price' },
                    totalPrice: { $sum: '$price' },
                    minPrice: { $min: '$price' },
                    maxPrice: { $max: '$price' },
                },
            },
            {
                $project: {
                    _id: 0,
                    category: '$_id',
                    productsCount: 1,
                    averagePrice: { $round: ['$averagePrice', 2] },
                    totalPrice: 1,
                    minPrice: 1,
                    maxPrice: 1,
                },
            },
            {
                $sort: {
                    productsCount: -1,
                },
            },
        ]);

        res.render('mongo-products/stats.ejs', {
            title: 'MongoDB Product Statistics',
            stats,
        });
    } catch (error) {
        next(error);
    }
}