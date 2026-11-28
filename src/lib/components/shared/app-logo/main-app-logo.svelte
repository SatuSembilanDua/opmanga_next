<script lang="ts">
	import { resolve } from '$app/paths';
	import SvgAppLogo from './svg-app-logo.svelte';
</script>

<a href={resolve('')} class="linking">
	<div class="flex items-center">
		<img
			class="h-12 w-auto"
			src="/imgs/icon.png"
			alt="logo"
			width={275}
			height={260}
			loading="eager"
		/>
		<SvgAppLogo class="h-10 text-white" />
	</div>
</a>
