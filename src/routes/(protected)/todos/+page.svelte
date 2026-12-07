<script lang="ts">
    import type { PageProps } from './$types';
    import {
        Card,
        CardContent,
        CardDescription,
        CardHeader,
        CardTitle
    } from '#lib/components/ui/card/index.js';

    let { data }: PageProps = $props();
</script>

<main class="mx-auto max-w-3xl space-y-6 p-6 sm:p-8">
    <header class="space-y-2">
        <p class="text-sm font-medium text-muted-foreground">Taskspace</p>
        <h1 class="text-3xl font-bold tracking-tight">My tasks</h1>
        <p class="text-muted-foreground">Welcome, {data.user.name}.</p>
    </header>

    {#if data.todos.length === 0}
        <Card>
            <CardHeader>
                <CardTitle>All caught up</CardTitle>
                <CardDescription>You don't have any active tasks yet.</CardDescription>
            </CardHeader>
            <CardContent>
                <p class="text-sm text-muted-foreground">New tasks will appear here.</p>
            </CardContent>
        </Card>
    {:else}
        <ul class="space-y-3">
            {#each data.todos as todo (todo.id)}
                <li>
                    <a
                        href={`/todo/${todo.id}`}
                        class="block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <Card class="p-4 transition-colors hover:bg-muted/50">
                            <p class="truncate font-medium">{todo.text}</p>
                        </Card>
                    </a>
                </li>
            {/each}
        </ul>
    {/if}
</main>