<script lang="ts">
    import type { PageProps } from './$types';
    import { Button } from '#lib/components/ui/button/index.js';
    import {
        Card,
        CardContent,
        CardDescription,
        CardHeader,
        CardTitle
    } from '#lib/components/ui/card/index.js';
    import { Input } from '#lib/components/ui/input/index.js';

    let { data, form }: PageProps = $props();
</script>

<main class="mx-auto max-w-3xl space-y-6 p-6 sm:p-8">
    <header class="flex items-start justify-between gap-4">
        <div class="space-y-2">
            <p class="text-sm font-medium text-muted-foreground">Taskspace</p>
            <h1 class="text-3xl font-bold tracking-tight">My tasks</h1>
            <p class="text-muted-foreground">Welcome, {data.user.name}.</p>
        </div>
        <Button href="/done" variant="outline">Completed</Button>
    </header>

    <form method="POST" action="?/create" class="flex flex-col gap-3 sm:flex-row">
        <Input
            name="text"
            placeholder="What needs doing?"
            aria-label="Task description"
            class="flex-1"
            required
        />
        <Button type="submit">Add task</Button>
    </form>

    {#if form?.message}
        <p class="text-sm text-destructive" role="alert">{form.message}</p>
    {/if}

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
                    <Card class="flex-row items-center gap-3 p-4 transition-colors hover:bg-muted/50">
                        <a
                            href={`/todo/${todo.id}`}
                            class="block min-w-0 flex-1 truncate font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            {todo.text}
                        </a>

                        <form method="POST" action="?/complete">
                            <input type="hidden" name="id" value={todo.id} />
                            <Button type="submit" variant="outline" size="sm">Mark done</Button>
                        </form>
                    </Card>
                </li>
            {/each}
        </ul>
    {/if}
</main>