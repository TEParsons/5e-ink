<script>
    import { getContext } from "svelte";
    import { NumberInput } from "@svelte/einkui/input";

    let {
        cls
    } = $props()

    let stats = getContext("stats");


</script>

<div class=cls-mgr>
    <h2>Level {Object.keys(stats.class[cls].levels).length}</h2>
    {#each Object.keys(stats.class[cls].levels) as lvl}
        <h3>Level {lvl}</h3>
        {#if lvl > 1}
            <div>
                Hit die roll:
                <NumberInput 
                    bind:value={stats.class[cls].hitdice.rolls[lvl-2]}
                    min={1}
                    max={stats.class[cls].hitdice.die}
                />
            </div>
        {/if}
    {/each}
</div>

<style>
    .cls-mgr {
        padding: 1rem;
    }
</style>