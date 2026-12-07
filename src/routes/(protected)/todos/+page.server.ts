import type { PageServerLoad } from './$types';
import { todos } from '#lib/todo.server.ts';

export const load: PageServerLoad = async ({ parent }) => {
    const { user } = await parent();

    const items = await todos
        .find({ userId: user.id, done: false })
        .sort({ createdAt: -1 })
        .toArray();

    return {
        todos: items.map(({ _id, text, createdAt }) => ({
            id: _id.toString(),
            text,
            createdAt: createdAt.toISOString()
        }))
    };
};