import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { auth } from '#lib/auth.server.ts';
import { ObjectId } from 'mongodb';
import { todos } from '#lib/todo.server.ts';
import { categories } from '#lib/category.server.ts';

export const load: PageServerLoad = async ({ params, parent }) => {
    const { user, categories: userCategories } = await parent();

    if (!ObjectId.isValid(params.id)) {
        error(404, 'Todo not found');
    }

    const todo = await todos.findOne({
        _id: new ObjectId(params.id),
        userId: user.id
    });

    if (!todo) {
        error(404, 'Todo not found');
    }

    return {
        todo: {
            id: todo._id.toString(),
            text: todo.text,
            done: todo.done,
            categoryId: todo.categoryId ?? ''
        },
        categories: userCategories
    };
};

export const actions = {
    save: async ({ request, params }) => {
        const session = await auth.api.getSession({
            headers: request.headers
        });

        if (!session) {
            redirect(303, '/');
        }

        if (!ObjectId.isValid(params.id)) {
            return fail(404, { message: 'Task not found.' });
        }

        const formData = await request.formData();
        const text = formData.get('text');
        const categoryId = formData.get('categoryId');

        if (typeof text !== 'string' || !text.trim()) {
            return fail(400, { message: 'Task text cannot be empty.' });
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

        const result = await todos.updateOne(
            {
                _id: new ObjectId(params.id),
                userId: session.user.id
            },
            selectedCategoryId
                ? {
                    $set: {
                        text: text.trim(),
                        categoryId: selectedCategoryId,
                        updatedAt: new Date()
                    }
                }
                : {
                    $set: {
                    text: text.trim(),
                    updatedAt: new Date()
                    },
                    $unset: { categoryId: '' }
                }
        );

        if (result.matchedCount === 0) {
            return fail(404, { message: 'Task not found.' });
        }
    },
    complete: async ({ request, params }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    });

    if (!session) {
        redirect(303, '/');
    }

    if (!ObjectId.isValid(params.id)) {
        return fail(404, { message: 'Task not found.' });
    }

    const result = await todos.updateOne(
        {
            _id: new ObjectId(params.id),
            userId: session.user.id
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

    redirect(303, '/done');
    }
} satisfies Actions;