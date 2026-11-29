<script>
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { getPools } from "$lib/utils";
    import { getContext } from "svelte";

    let {
        trait=$bindable()
    } = $props()

    let stats = getContext("stats")
</script>


<p>{trait.description}</p>

{#if trait.pool}
    {@const pool = getPools(stats)[trait.pool]}
    <SlotsSlider
        label="**{pool.name} charges**"
        bind:value={stats.current.pools[trait.pool]}
        total={pool.total}
        inverse
        round
    />
{/if}