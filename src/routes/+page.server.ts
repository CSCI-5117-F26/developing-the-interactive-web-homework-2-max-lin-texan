import type { PageServerLoad } from './$types';
import { auth } from '#lib/auth.server.ts';
import { categories } from '#lib/category.server.ts';
import { todos } from '#lib/todo.server.ts';

export const load: PageServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    });

    if (!session) {
        return {
            user: null,
            categories: [],
            todos: []
        };
    }

    const [items, userCategories] = await Promise.all([
        todos
            .find({ userId: session.user.id, done: false })
            .sort({ createdAt: -1 })
            .limit(10)
            .toArray(),
        categories.find({ userId: session.user.id }).toArray()
    ]);

    const categoryNames = new Map(
        userCategories.map(({ _id, name }) => [_id.toString(), name])
    );

    return {
        user: { name: session.user.name },
        categories: userCategories.map(({ _id, name }) => ({
            id: _id.toString(),
            name
        })),
        todos: items.map(({ _id, text, categoryId }) => ({
            id: _id.toString(),
            text,
            categoryName: categoryId ? (categoryNames.get(categoryId) ?? null) : null
        }))
    };
};