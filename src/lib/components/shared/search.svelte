<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { SearchIcon } from '@lucide/svelte';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import { resolve } from '$app/paths';

	const DEBOUNCE_MS = 2000;
	let timer: ReturnType<typeof setTimeout> | undefined;

	const initialQuery = page.url.searchParams.get('query') ?? '';

	function handleSearch(term: string) {
		clearTimeout(timer);
		timer = setTimeout(() => {
			const params = new SvelteURLSearchParams([...page.url.searchParams]);
			params.set('page', '1');
			if (term) {
				params.set('query', term);
			} else {
				params.delete('query');
			}

			goto(resolve(`?${params.toString()}`), {
				replace: true
			}).catch((err) => {
				console.debug('goto failed', err);
			});
		}, DEBOUNCE_MS);
	}
</script>

<div class="relative flex flex-1">
	<input
		type="search"
		class="w-full rounded-sm border py-2 pl-10 text-sm outline-2"
		placeholder="Cari..."
		value={initialQuery}
		oninput={(e) => handleSearch(e.currentTarget.value)}
	/>
	<SearchIcon class="absolute top-2 left-3 h-5 w-5 text-gray-500" />
</div>
