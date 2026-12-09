<script lang="ts">
    import { invalidateAll } from '$app/navigation';
    import type { PageProps } from './$types';
    import { authClient } from '#lib/auth-client.ts';
    import { Button } from '#lib/components/ui/button/index.js';
    import {
        Card,
        CardContent,
        CardDescription,
        CardHeader,
        CardTitle
    } from '#lib/components/ui/card/index.js';

    let { data }: PageProps = $props();
    let signInError = $state('');
    let signOutError = $state('');

    async function signInWithGitHub() {
        signInError = '';

        try {
            const { error } = await authClient.signIn.social({
                provider: 'github',
                callbackURL: '/'
            });

            if (error) {
                signInError = error.message ?? 'GitHub 登入失敗，請稍後再試。';
            }
        } catch (error) {
            signInError = error instanceof Error ? error.message : '登入失敗，請稍後再試。';
        }
    }

    async function signOut() {
        signOutError = '';

        try {
            const { error } = await authClient.signOut();

            if (error) {
                signOutError = error.message ?? 'Could not sign out.';
                return;
            }

            await invalidateAll();
        } catch (error) {
            signOutError = error instanceof Error ? error.message : 'Could not sign out.';
        }
    }
</script>

{#if data.user}
    <header class="border-b">
        <nav class="mx-auto flex max-w-5xl items-center gap-4 px-6 py-3">
            <a href="/" class="font-semibold" aria-current="page">Taskspace</a>
            <a href="/todos" class="text-sm text-muted-foreground hover:text-foreground">Tasks</a>
            <a href="/done" class="text-sm text-muted-foreground hover:text-foreground">Completed</a>
            <a href="/categories" class="text-sm text-muted-foreground hover:text-foreground">
                Categories
            </a>
            <span class="ml-auto text-sm text-muted-foreground">{data.user.name}</span>
            <Button variant="outline" size="sm" onclick={signOut}>Sign out</Button>
        </nav>
        {#if data.categories.length > 0}
            <nav
                aria-label="Categories"
                class="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-6 pb-3"
            >
                {#each data.categories as category (category.id)}
                    <a
                        href={`/todos/${category.id}`}
                        class="shrink-0 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground hover:text-foreground"
                    >
                        {category.name}
                    </a>
                {/each}
            </nav>
        {/if}
        {#if signOutError}
            <p class="mx-auto max-w-5xl px-6 pb-3 text-sm text-destructive" role="alert">
                {signOutError}
            </p>
        {/if}
    </header>

    <main class="mx-auto max-w-3xl space-y-6 p-6 sm:p-8">
        <header class="space-y-2">
            <!-- <p class="text-sm font-medium text-muted-foreground">Personal task manager</p> -->
            <h1 class="text-3xl font-bold tracking-tight">Welcome, {data.user.name}</h1>
            <p class="text-muted-foreground">Look at your 10 most recent active tasks.</p>
        </header>

        {#if data.todos.length === 0}
            <Card>
                <CardHeader>
                    <CardTitle>No active tasks yet</CardTitle>
                    <CardDescription>Add a task to get started.</CardDescription>
                </CardHeader>
                <CardContent>
                    <a href="/todos" class="text-sm font-medium underline underline-offset-4">
                        Go to all tasks
                    </a>
                </CardContent>
            </Card>
        {:else}
            <ul class="space-y-3">
                {#each data.todos as todo (todo.id)}
                    <li>
                        <a
                            href={`/todo/${todo.id}`}
                            class="flex items-baseline gap-2 rounded-xl border p-4 hover:bg-muted/50"
                        >
                            <span class="min-w-0 flex-1 truncate font-medium">{todo.text}</span>
                            <span class="shrink-0 text-xs text-muted-foreground">
                                {todo.categoryName ?? 'Uncategorized'}
                            </span>
                        </a>
                    </li>
                {/each}
            </ul>
            <a href="/todos" class="inline-block text-sm font-medium underline underline-offset-4">
                View all tasks
            </a>
        {/if}
    </main>
{:else}
    <main class="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-5 px-6 text-center">
        <div class="space-y-2">
            <p class="text-sm font-medium text-muted-foreground">Personal task manager</p>
            <h1 class="text-4xl font-bold tracking-tight">Taskspace</h1>
            <p class="text-muted-foreground">Keep your tasks organized in one place.</p>
        </div>

        <Button onclick={signInWithGitHub}>Continue with GitHub</Button>

        {#if signInError}
            <p class="text-sm text-destructive" role="alert">{signInError}</p>
        {/if}
    </main>
{/if}