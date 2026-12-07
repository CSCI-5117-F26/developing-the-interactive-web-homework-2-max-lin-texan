import { building } from '$app/env';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { auth } from '#lib/auth.server.ts';

export async function handle({ event, resolve }) {
    return svelteKitHandler({ event, resolve, auth, building });
}