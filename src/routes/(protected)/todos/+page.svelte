<script lang="ts">
    import type { PageProps } from './$types';

    let { data }: PageProps = $props();
</script>

<main class="mx-auto max-w-3xl space-y-3 p-8">
    <p class="text-sm text-muted-foreground">Successfully logged in</p>
    <h1 class="text-3xl font-bold">Hi, {data.user.name}</h1>
    <p>Add your todo list here!</p>
</main>