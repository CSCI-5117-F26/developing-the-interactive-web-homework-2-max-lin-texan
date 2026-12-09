<script lang="ts">
    import { goto } from '$app/navigation';
    import type { LayoutProps } from './$types';
    import { authClient } from '#lib/auth-client.ts';
    import { Button } from '#lib/components/ui/button/index.js';
    import { page } from '$app/state';

    let { children, data }: LayoutProps = $props();
    let signOutError = $state('');

    async function signOut() {
        signOutError = '';

        try {
            const { error } = await authClient.signOut();

            if (error) {
                signOutError = error.message ?? 'Could not sign out.';
                return;
            }

            await goto('/');
        } catch (error) {
            signOutError = error instanceof Error ? error.message : 'Could not sign out.';
        }
    }
</script>

<header class="border-b">
    <nav class="mx-auto flex max-w-5xl items-center gap-4 px-6 py-3">
        <a href="/todos" class="font-semibold">Taskspace</a>
        <a
            href="/todos"
            class={page.url.pathname === '/todos'
                ? 'text-sm font-medium text-foreground'
                : 'text-sm text-muted-foreground hover:text-foreground'}
            aria-current={page.url.pathname === '/todos' ? 'page' : undefined}
        >
            Tasks
        </a>

        <a
            href="/done"
            class={page.url.pathname === '/done'
                ? 'text-sm font-medium text-foreground'
                : 'text-sm text-muted-foreground hover:text-foreground'}
            aria-current={page.url.pathname === '/done' ? 'page' : undefined}
        >
            Completed
        </a>

        <span class="ml-auto text-sm text-muted-foreground">{data.user.name}</span>
        <Button variant="outline" size="sm" onclick={signOut}>Sign out</Button>
    </nav>

    {#if signOutError}
        <p class="mx-auto max-w-5xl px-6 pb-3 text-sm text-destructive" role="alert">
            {signOutError}
        </p>
    {/if}
</header>

{@render children()}