import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { auth } from '#lib/auth.server.ts';
import { todos } from '#lib/todo.server.ts';
import { ObjectId } from 'mongodb';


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

        if (typeof text !== 'string' || !text.trim()) {
            return fail(400, { message: 'Enter a task description.' });
        }

        const now = new Date();

        await todos.insertOne({
            userId: session.user.id,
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