<script>
	let { children } = $props();

	export const prerender = true;
</script>

<svelte:head>
	
</svelte:head>

{@render children?.()}
