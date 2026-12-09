import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { auth } from '#lib/auth.server.ts';
import { todos } from '#lib/todo.server.ts';
import { ObjectId } from 'mongodb';
import { categories } from '#lib/category.server.ts';


export const load: PageServerLoad = async ({ parent }) => {
    const { user, categories: userCategories } = await parent();

    const items = await todos
        .find({ userId: user.id, done: false })
        .sort({ createdAt: -1 })
        .toArray();

    const categoryNames = new Map(userCategories.map(({ id, name }) => [id, name]));

    return {
        categories: userCategories,
        todos: items.map(({ _id, text, createdAt, categoryId }) => ({
            id: _id.toString(),
            text,
            createdAt: createdAt.toISOString(),
            categoryName: categoryId ? (categoryNames.get(categoryId) ?? null) : null
        }))
    };
};

export const actions = {
    create: async ({ request }) => {
        const session = await auth.api.getSession({
            headers: request.headers
        });

        if (!session) {
            redirect(303, '/');
        }

        const formData = await request.formData();
        const text = formData.get('text');
        const categoryId = formData.get('categoryId');

        if (typeof text !== 'string' || !text.trim()) {
            return fail(400, { message: 'Enter a task description.' });
        }

        if (typeof categoryId !== 'string') {
            return fail(400, { message: 'Invalid category.' });
        }

        let selectedCategoryId: string | undefined;

        if (categoryId) {
            if (!ObjectId.isValid(categoryId)) {
                return fail(400, { message: 'Invalid category.' });
            }

            const category = await categories.findOne({
                _id: new ObjectId(categoryId),
                userId: session.user.id
            });

            if (!category) {
                return fail(400, { message: 'Select a valid category.' });
            }

            selectedCategoryId = category._id.toString();
        }

        const now = new Date();

        await todos.insertOne({
            userId: session.user.id,
            ...(selectedCategoryId ? { categoryId: selectedCategoryId } : {}),
            text: text.trim(),
            done: false,
            createdAt: now,
            updatedAt: now
        });
    },

    complete: async ({ request }) => {
        const session = await auth.api.getSession({
            headers: request.headers
        });

        if (!session) {
            redirect(303, '/');
        }

        const id = (await request.formData()).get('id');

        if (typeof id !== 'string' || !ObjectId.isValid(id)) {
            return fail(400, { message: 'Invalid task.' });
        }

        const result = await todos.updateOne(
            {
                _id: new ObjectId(id),
                userId: session.user.id,
                done: false
            },
            {
                $set: {
                    done: true,
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return fail(404, { message: 'Task not found.' });
        }
    }
} satisfies Actions;