import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import { auth } from '#lib/auth.server.ts';
import { categories } from '#lib/category.server.ts';

export const load: LayoutServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    });

    if (!session) {
        redirect(303, '/');
    }

    const userCategories = await categories
        .find({ userId: session.user.id })
        .sort({ name: 1 })
        .toArray();

    return {
        user: session.user,
        categories: userCategories.map(({ _id, name }) => ({
            id: _id.toString(),
            name
        }))
    };
};