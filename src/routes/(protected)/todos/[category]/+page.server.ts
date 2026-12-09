import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { ObjectId } from 'mongodb';
import { auth } from '#lib/auth.server.ts';
import { categories } from '#lib/category.server.ts';
import { todos } from '#lib/todo.server.ts';

export const load: PageServerLoad = async ({ params, parent }) => {
    const { user } = await parent();

    if (!ObjectId.isValid(params.category)) {
        error(404, 'Category not found');
    }

    const category = await categories.findOne({
        _id: new ObjectId(params.category),
        userId: user.id
    });

    if (!category) {
        error(404, 'Category not found');
    }

    const items = await todos
        .find({
            userId: user.id,
            categoryId: category._id.toString(),
            done: false
        })
        .sort({ createdAt: -1 })
        .toArray();

    return {
        category: {
            id: category._id.toString(),
            name: category.name
        },
        todos: items.map(({ _id, text }) => ({
            id: _id.toString(),
            text
        }))
    };
};

export const actions = {
    create: async ({ request, params }) => {
        const session = await auth.api.getSession({
            headers: request.headers
        });

        if (!session) {
            redirect(303, '/');
        }

        if (!ObjectId.isValid(params.category)) {
            return fail(404, { message: 'Category not found.' });
        }

        const category = await categories.findOne({
            _id: new ObjectId(params.category),
            userId: session.user.id
        });

        if (!category) {
            return fail(404, { message: 'Category not found.' });
        }

        const text = (await request.formData()).get('text');

        if (typeof text !== 'string' || !text.trim()) {
            return fail(400, { message: 'Enter a task description.' });
        }

        const now = new Date();

        await todos.insertOne({
            userId: session.user.id,
            categoryId: category._id.toString(),
            text: text.trim(),
            done: false,
            createdAt: now,
            updatedAt: now
        });
    }
} satisfies Actions;
