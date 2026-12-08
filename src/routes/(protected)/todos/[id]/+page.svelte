<script lang="ts">
    import type { PageProps } from './$types';
    import { Badge } from '#lib/components/ui/badge/index.js';
    import {
        Card,
        CardContent,
        CardHeader,
        CardTitle
    } from '#lib/components/ui/card/index.js';

    let { data }: PageProps = $props();
</script>

<main class="mx-auto max-w-3xl space-y-6 p-6 sm:p-8">
    <header class="space-y-3">
        <p class="text-sm font-medium text-muted-foreground">Taskspace</p>
        <h1 class="text-3xl font-bold tracking-tight">Task details</h1>
        <a href="/todos" class="text-sm font-medium underline underline-offset-4">
            Back to active tasks
        </a>
    </header>

    <Card>
        <CardHeader class="flex-row items-center justify-between gap-4">
            <CardTitle>Task</CardTitle>
            {#if data.todo.done}
                <Badge variant="secondary">Done</Badge>
            {/if}
        </CardHeader>
        <CardContent>
            <p class="whitespace-pre-wrap break-words">{data.todo.text}</p>
        </CardContent>
    </Card>
</main>