import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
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