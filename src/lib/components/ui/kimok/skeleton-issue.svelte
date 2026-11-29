<script lang="ts">
	import PageTitle from '#lib/components/shared/page-title.svelte';
	import SkeletonKomik from '#lib/components/shared/skeleton-komik.svelte';
	import Skeleton from '#lib/components/shared/skeleton.svelte';
</script>

<div
	class="my-4 flex flex-col items-start justify-start md:mb-0 md:flex-row md:items-center md:justify-between"
>
	<PageTitle>
		<Skeleton class="mb-1 h-5 w-96" />
	</PageTitle>
	<Skeleton class="h-5 w-80" />
</div>
<div class="grid grid-cols-3 gap-4 md:grid-cols-6 md:gap-6">
	<SkeletonKomik />
</div>
<div class="mt-4 mb-20 flex justify-center">
	<Skeleton class="h-8 w-80" />
</div>
