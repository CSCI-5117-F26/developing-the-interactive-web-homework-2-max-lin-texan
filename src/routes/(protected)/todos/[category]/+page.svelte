<script lang="ts">
	import type { PageProps } from './$types';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';

	let { data, form }: PageProps = $props();
</script>

<main class="mx-auto max-w-3xl space-y-6 p-6 sm:p-8">
	<header class="space-y-2">
		<p class="text-sm font-medium text-muted-foreground">Category</p>
		<h1 class="text-3xl font-bold tracking-tight">{data.category.name}</h1>
		<a href="/todos" class="text-sm font-medium underline underline-offset-4">
			All tasks
		</a>
	</header>

	<form method="POST" action="?/create" class="flex flex-col gap-3 sm:flex-row">
		<Input
			name="text"
			placeholder={`Add a task to ${data.category.name}`}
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
				<CardTitle>No active tasks in this category</CardTitle>
				<CardDescription>Tasks assigned to this category will appear here.</CardDescription>
			</CardHeader>
			<CardContent>
				<p class="text-sm text-muted-foreground">
					Existing tasks are not assigned to a category yet.
				</p>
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
