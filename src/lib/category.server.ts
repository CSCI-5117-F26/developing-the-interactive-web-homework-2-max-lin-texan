import { db } from '#lib/mongo.server.ts';

export type CategoryDocument = {
    userId: string;
    name: string;
    createdAt: Date;
};

export const categories = db.collection<CategoryDocument>('categories');