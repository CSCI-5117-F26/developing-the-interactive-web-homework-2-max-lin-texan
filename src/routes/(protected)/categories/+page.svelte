<script lang="ts">
    import type { PageProps } from './$types';
    import { Button } from '#lib/components/ui/button/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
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
    <header class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Categories</h1>
        <p class="text-muted-foreground">Create and organize your task categories.</p>
    </header>

    <section class="space-y-3">
        <h2 class="text-lg font-semibold">Add a category</h2>
        <form method="POST" action="?/createCategory" class="flex gap-3">
            <Input
                name="name"
                placeholder="New category"
                aria-label="Category name"
                class="flex-1"
                required
            />
            <Button type="submit">Add category</Button>
        </form>
        {#if form?.message}
            <p class="text-sm text-destructive" role="alert">{form.message}</p>
        {/if}
    </section>

    <section class="space-y-3">
        <h2 class="text-lg font-semibold">Your categories</h2>
        {#if data.categories.length === 0}
            <Card>
                <CardHeader>
                    <CardTitle>No categories yet</CardTitle>
                    <CardDescription>Create one to organize your tasks.</CardDescription>
                </CardHeader>
            </Card>
        {:else}
            <ul class="space-y-2">
                {#each data.categories as category (category.id)}
                    <li>
                        <a
                            href={`/todos/${category.id}`}
                            class="block rounded-lg border px-4 py-3 text-sm font-medium hover:bg-muted/50"
                        >
                            {category.name}
                        </a>
                    </li>
                {/each}
            </ul>
        {/if}
    </section>
</main>
