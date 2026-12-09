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

    let { data, form }: PageProps = $props();
</script>

<main class="mx-auto max-w-3xl space-y-6 p-6 sm:p-8">
    <header class="flex items-start justify-between gap-4">
        <div class="space-y-2">
            <p class="text-sm font-medium text-muted-foreground">Taskspace</p>
            <h1 class="text-3xl font-bold tracking-tight">Completed tasks</h1>
            <p class="text-muted-foreground">Tasks you've finished.</p>
        </div>
        <a href="/todos" class="text-sm font-medium underline underline-offset-4">
            Back to active tasks
        </a>
    </header>

    {#if form?.message}
    <p class="text-sm text-destructive" role="alert">{form.message}</p>
    {/if}

    {#if data.todos.length === 0}
        <Card>
            <CardHeader>
                <CardTitle>No completed tasks yet</CardTitle>
                <CardDescription>Finished tasks will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
                <p class="text-sm text-muted-foreground">Go back to your active tasks to get started.</p>
            </CardContent>
        </Card>
    {:else}
        <ul class="space-y-3">
            {#each data.todos as todo (todo.id)}
                <li>
                    <Card class="flex-row items-center gap-3 p-4">
                        <a
                            href={`/todo/${todo.id}`}
                            class="block min-w-0 flex-1 truncate text-muted-foreground line-through"
                        >
                            {todo.text}
                        </a>

                        <form method="POST" action="?/restore">
                            <input type="hidden" name="id" value={todo.id} />
                            <Button
                                type="submit"
                                variant="outline"
                                size="sm"
                                aria-label={`Restore ${todo.text} to active tasks`}
                            >
                                Restore
                            </Button>
                        </form>

                        <form method="POST" action="?/delete">
                            <input type="hidden" name="id" value={todo.id} />
                            <Button
                                type="submit"
                                variant="destructive"
                                size="sm"
                                aria-label={`Delete ${todo.text}`}
                            >
                                Delete
                            </Button>
                        </form>
                    </Card>
                </li>
            {/each}
        </ul>
    {/if}
</main>