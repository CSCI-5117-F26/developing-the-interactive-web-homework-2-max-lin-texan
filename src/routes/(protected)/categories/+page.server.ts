import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { auth } from '#lib/auth.server.ts';
import { categories } from '#lib/category.server.ts';

export const load: PageServerLoad = async ({ parent }) => {
    const { categories: userCategories } = await parent();
    return { categories: userCategories };
};

export const actions = {
    createCategory: async ({ request }) => {
        const session = await auth.api.getSession({
            headers: request.headers
        });

        if (!session) {
            redirect(303, '/');
        }

        const name = (await request.formData()).get('name');

        if (typeof name !== 'string' || !name.trim()) {
            return fail(400, { message: 'Enter a category name.' });
        }

        const trimmedName = name.trim();
        const existing = await categories.findOne({
            userId: session.user.id,
            name: trimmedName
        });

        if (existing) {
            return fail(400, { message: 'That category already exists.' });
        }

        await categories.insertOne({
            userId: session.user.id,
            name: trimmedName,
            createdAt: new Date()
        });
    }
} satisfies Actions;
