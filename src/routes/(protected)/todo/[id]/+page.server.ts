import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { auth } from '#lib/auth.server.ts';
import { ObjectId } from 'mongodb';
import { todos } from '#lib/todo.server.ts';

export const load: PageServerLoad = async ({ params, parent }) => {
    const { user } = await parent();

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
            done: todo.done
        }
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

        const text = (await request.formData()).get('text');

        if (typeof text !== 'string' || !text.trim()) {
            return fail(400, { message: 'Task text cannot be empty.' });
        }

        const result = await todos.updateOne(
            {
                _id: new ObjectId(params.id),
                userId: session.user.id
            },
            {
                $set: {
                    text: text.trim(),
                    updatedAt: new Date()
                }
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