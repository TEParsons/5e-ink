<script>
    import { getContext } from "svelte";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { getTotalSlots, getAdvancements, sentenceCase } from "$lib/utils";
    import Spell from "./Spell.svelte"
    import SpellStatsCtrl from "./SpellStatsCtrl.svelte";
    import { Array, ArrayItem } from "@svelte/einkui/array";

    let stats = getContext("stats");
    let prefs = getContext("prefs");
</script>

<div class=page>
    <SpellStatsCtrl />

    <div class=level-header>
        <h3>Cantrips</h3>
    </div>
    <Array
        flush
    >
        {#each getAdvancements(stats) as advancement}
            {#each Object.keys(advancement.casting?.cantrips || []) as i}
                <ArrayItem>
                    <Spell 
                        bind:spell={advancement.casting.cantrips[i]}
                    />
                </ArrayItem>
            {/each}
        {/each}
    </Array>
    {#each Object.keys(stats.current.spellslots) as level}
        {#if stats.current.spellslots[level] !== undefined}
            <div class=level-header>
                <h3>
                    {`${sentenceCase(level)} level`}
                </h3>
                <SlotsSlider 
                    bind:value={stats.current.spellslots[level]}
                    total={getTotalSlots(stats, level)}
                    inverse
                    round
                />
            </div>
            <Array
                flush
            >
                {#each getAdvancements(stats) as advancement}
                    {#each Object.entries(advancement.casting?.spells || []) as [i, spell]}
                        {#if spell.level === level}
                            <ArrayItem>
                                <Spell 
                                    bind:spell={advancement.casting.spells[i]}
                                />
                            </ArrayItem>
                        {/if}
                    {/each}
                {/each}
        </Array>
        {/if}
    {/each}
</div>

<style>
    .page {
        margin: auto;
        max-width: 20cm;
        padding: 1rem;
    }
    .level-header {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
    }
    .spell-list {
        display: flex;
        flex-direction: column;
        margin-bottom: 2rem;
    }
</style>