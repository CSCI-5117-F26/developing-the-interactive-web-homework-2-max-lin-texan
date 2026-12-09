import { db } from '#lib/mongo.server.ts';

export type TodoDocument = {
    userId: string;
    categoryId?: string;
    text: string;
    done: boolean;
    createdAt: Date;
    updatedAt: Date;
};

export const todos = db.collection<TodoDocument>('todos');
