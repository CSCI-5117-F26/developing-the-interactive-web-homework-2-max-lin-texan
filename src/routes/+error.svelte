<script lang="ts">
    import { page } from '$app/state';
    import { Button } from '#lib/components/ui/button/index.js';
</script>

<main class="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
    <p class="text-sm font-medium text-muted-foreground">Error {page.status}</p>
    <h1 class="text-3xl font-bold">
        {page.status === 404 ? 'Page not found' : 'Something went wrong'}
    </h1>
    <p class="text-muted-foreground">
        {page.status === 404 ? 'This page does not exist.' : 'Please try again.'}
    </p>
    <Button href="/todos" variant="outline">Back to tasks</Button>
</main>