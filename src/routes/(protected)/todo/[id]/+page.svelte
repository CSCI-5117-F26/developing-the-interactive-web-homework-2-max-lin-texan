<script lang="ts">
    import type { PageProps } from './$types';
    import { Badge } from '#lib/components/ui/badge/index.js';
    import { Button } from '#lib/components/ui/button/index.js';
    import {
        Card,
        CardContent,
        CardHeader,
        CardTitle
    } from '#lib/components/ui/card/index.js';
    import { Textarea } from '#lib/components/ui/textarea/index.js';

    let { data, form }: PageProps = $props();
</script>

<main class="mx-auto max-w-3xl space-y-6 p-6 sm:p-8">
    <header class="space-y-3">
        <!-- <p class="text-sm font-medium text-muted-foreground">Taskspace</p> -->
        <h1 class="text-3xl font-bold tracking-tight">Task details</h1>
        <a href="/todos" class="text-sm font-medium underline underline-offset-4">
            Back to active tasks
        </a>
    </header>

    <Card>
        <CardHeader class="flex-row items-center justify-between gap-4">
            <CardTitle>Edit task</CardTitle>
            {#if data.todo.done}
                <Badge variant="secondary">Done</Badge>
            {/if}
        </CardHeader>
        <CardContent>
            <form method="POST" action="?/save" class="space-y-4">
                <Textarea
                    name="text"
                    value={data.todo.text}
                    aria-label="Task description"
                    class="min-h-40"
                    required
                />

                <label class="block space-y-2">
                    <span class="text-sm font-medium">Category</span>
                    <select
                        name="categoryId"
                        value={data.todo.categoryId}
                        aria-label="Task category"
                        class="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm sm:w-64"
                    >
                        <option value="">No category</option>
                        {#each data.categories as category (category.id)}
                            <option value={category.id}>{category.name}</option>
                        {/each}
                    </select>
                </label>

                {#if form?.message}
                    <p class="text-sm text-destructive" role="alert">{form.message}</p>
                {/if}

                <Button type="submit">Save changes</Button>
            </form>
            {#if !data.todo.done}
                <form method="POST" action="?/complete">
                    <Button type="submit" variant="outline">Mark as done</Button>
                </form>
            {/if}
        </CardContent>
    </Card>
</main>