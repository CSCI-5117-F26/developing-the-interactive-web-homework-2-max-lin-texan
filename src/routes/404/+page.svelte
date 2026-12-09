<script lang="ts">
    import { Button } from '#lib/components/ui/button/index.js';
</script>

<main class="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
    <p class="text-sm font-medium text-muted-foreground">Error 404</p>
    <h1 class="text-3xl font-bold">Page not found</h1>
    <p class="text-muted-foreground">The page you requested does not exist.</p>
    <Button href="/todos" variant="outline">Back to tasks</Button>
</main>