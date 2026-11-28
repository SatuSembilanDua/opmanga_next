<script lang="ts">
	import { MoonIcon, SunIcon } from '@lucide/svelte';
	import { mode, toggleMode } from 'mode-watcher';
</script>

<div class="flex items-center">
	<label
		for="hs-large-soft-switch-with-icons"
		class="relative inline-block h-8 w-15 cursor-pointer"
	>
		<input
			type="checkbox"
			id="hs-large-soft-switch-with-icons"
			class="peer sr-only"
			checked={mode.current === 'dark'}
			onchange={toggleMode}
		/>
		<span
			class="absolute inset-0 rounded-full bg-background transition-colors duration-200 ease-in-out peer-disabled:pointer-events-none peer-disabled:opacity-50"
		></span>
		<span
			class="absolute inset-s-0.5 top-1/2 size-7 -translate-y-1/2 rounded-full bg-foreground shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full"
		></span>
		<span
			class="absolute inset-s-1.5 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center text-background transition-colors duration-200"
		>
			<SunIcon size={18} />
		</span>
		<span
			class="absolute inset-e-1.5 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center text-background transition-colors duration-200"
		>
			<MoonIcon size={18} />
		</span>
	</label>
</div>
