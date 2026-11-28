<script lang="ts">
	import { ChevronUpIcon } from '@lucide/svelte';

	function scrollToTop() {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	}
</script>

<div class="hidden md:block">
	<div
		class="fixed right-4 bottom-10 cursor-pointer rounded-full bg-primary p-2 text-white"
		onclick={scrollToTop}
		role="button"
		tabindex="0"
		onkeydown={(e) => e.key === 'Enter' && scrollToTop()}
	>
		<ChevronUpIcon size={16} />
	</div>
</div>
