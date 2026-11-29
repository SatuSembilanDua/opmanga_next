<script lang="ts">
	import { resolve } from '$app/paths';
</script>

{#snippet NavLink(href: string, label: string)}
	<a
		href={resolve(href as '')}
		class="linking p-1.5 text-primary-foreground hover:bg-accent-foreground focus:bg-accent-foreground active:bg-accent-foreground md:px-4 md:py-2"
	>
		{label}
	</a>
{/snippet}

<div class="border-b-4 border-accent-foreground bg-primary md:px-20">
	<div class="flex items-center justify-between">
		<div class="flex items-center justify-start">
			{@render NavLink('/', 'One Piece')}
			{@render NavLink('kimok', 'Komik')}
			{@render NavLink('manga', 'Manga')}
		</div>
		<div class="flex items-center justify-start"></div>
	</div>
</div>
