<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import NotFound from '#lib/components/shared/not-found.svelte';
</script>

<div class="px-2 py-5 md:px-10">
	<div class="flex flex-col items-center justify-center py-20 text-sm max-md:px-4">
		{#if page.status === 404}
			<NotFound />
		{:else}
			<h1
				class="from-brand-ink to-brand-amber bg-linear-to-r bg-clip-text text-4xl font-bold text-transparent"
			>
				Error {page.status}
			</h1>
			<div
				class="from-brand-ink to-brand-amber my-5 h-px w-80 rounded bg-linear-to-r md:my-7"
			></div>
			<p class="max-w-lg text-center text-gray-400 md:text-xl">{page.error?.message}</p>
			<a
				href={resolve('')}
				class="group bg-brand-amber mt-10 flex items-center gap-1 rounded-full px-7 py-2.5 font-medium text-gray-800 transition-all hover:bg-gray-200 active:scale-95"
			>
				Kembali ke beranda
			</a>
		{/if}
	</div>
</div>
