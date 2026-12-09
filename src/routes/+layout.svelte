<script>
	import './layout.css';
	import { page } from '$app/state';

	let { children } = $props();
</script>

<div class="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
	{#if page.url.pathname !== '/'}
		<header class="w-full border-b border-slate-200 bg-white px-6 py-4">
			<div class="max-w-5xl mx-auto">
				<a
					href="/"
					class="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
				>
					<span>←</span>
					<span>Vissza a főoldalra</span>
				</a>
			</div>
		</header>
	{/if}

	<main class="flex-1 flex flex-col">
		{@render children()}
	</main>
</div>