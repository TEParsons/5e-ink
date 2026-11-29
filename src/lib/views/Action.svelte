<script>
    import { getContext } from "svelte";
    import { getPools } from "$lib/utils";
    import { MarkdownCtrl } from "$lib/ui/ctrls";
    import { SlotsSlider } from "@svelte/einkui/slider";

    let {
        action=$bindable(),
        spellslots=$bindable()
    } = $props()

    let stats = getContext("stats");

</script>

<div class=class-action-view>
    <MarkdownCtrl 
        value={action.description}
    />

    {#if action.pool}
        {@const pool = getPools(stats)[action.pool]}
        <SlotsSlider
            label="**{pool.name} charges**"
            bind:value={stats.current.pools[action.pool]}
            total={pool.total}
            inverse
            round
        />
    {/if}
</div>