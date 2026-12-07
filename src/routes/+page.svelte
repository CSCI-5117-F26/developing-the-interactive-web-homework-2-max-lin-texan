<script lang="ts">
    import { authClient } from '#lib/auth-client.ts';
    import { Button } from '#lib/components/ui/button/index.js';
    

    let signInError = $state('');

    async function signInWithGitHub() {
        signInError = '';

        try {
            const { error } = await authClient.signIn.social({
                provider: 'github',
                callbackURL: '/'
            });

            if (error) {
                signInError = error.message ?? 'GitHub 登入失敗，請稍後再試。';
            }
        } catch (error) {
            signInError = error instanceof Error ? error.message : '登入失敗，請稍後再試。';
        }
    }
</script>

<main class="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-5 px-6 text-center">
    <div class="space-y-2">
        <p class="text-sm font-medium text-muted-foreground">Personal task manager</p>
        <h1 class="text-4xl font-bold tracking-tight">Taskspace</h1>
        <p class="text-muted-foreground">Keep your tasks organized in one place.</p>
    </div>

    <Button onclick={signInWithGitHub}>Continue with GitHub</Button>

    {#if signInError}
        <p class="text-sm text-destructive" role="alert">{signInError}</p>
    {/if}
</main>