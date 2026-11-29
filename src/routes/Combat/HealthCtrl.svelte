<script>
    import { getContext } from "svelte";
    import { getMaxHealth, longRest } from "$lib/utils.js";
    import { NumberInput } from "@svelte/einkui/input";
    import { Stepper } from "@svelte/einkui/stepper";
    import { Button } from "@svelte/einkui/button";
    import { SlotsSlider, ProgressSlider } from "@svelte/einkui/slider";
    import DeathSavesCtrl from "./DeathSavesCtrl.svelte";
    import { current } from "$lib/characters";

    let stats = getContext("stats")

    let hitdice = {
        sorcerer: 6,
        wizard: 6,
        artificer: 8, 
        bard: 8, 
        cleric: 8, 
        druid: 8, 
        monk: 8, 
        rogue: 8, 
        warlock: 8,
        fighter: 10, 
        paladin: 10, 
        ranger: 10,
        barbarian: 12
    }

    let total = $derived(getMaxHealth(stats))
    // make temp hp only update when hp is set
    let temphp = $state.raw(0)

    let deathSaves = $state(4)
</script>

<div class=health-ctrl>
    <ProgressSlider 
        bind:value={stats.current.damage}
        label="### Health"
        total={total}
        inverse
        overflow
        readonly
    >
        {#snippet ctrls()}
            <div class=health-stepper>
                <NumberInput 
                    title="Health"
                    bind:value={
                        () => total - stats.current.damage,
                        (value) => stats.current.damage = total - value
                    }
                    onopen={evt => temphp = stats.current.hptemp}
                    onclose={evt => {
                        if (evt === "OK") {
                            stats.current.hptemp = $state.snapshot(temphp)
                        }
                    }}
                    max={total}
                    min={0}
                    large
                >
                    {#if temphp > 0}
                        Temporary HP:
                        <Stepper 
                            bind:value={temphp}
                            bind:initial={stats.current.hptemp}
                            label="Temporary HP"
                        />
                    {:else}
                        <Button 
                            label="Add temporary HP"
                            icon="+"
                            onclick={evt => temphp = 1}
                            ghost
                        />
                    {/if}
                </NumberInput> 
                / {total}
            </div>
        {/snippet}
    </ProgressSlider>
    
    {#if stats.current.hptemp}
        <SlotsSlider 
            bind:value={stats.current.hptemp}
            total={stats.current.hptemp}
            readonly
        />
    {/if}
    <div class=ctrls>
        {#each Object.keys(stats.class) as cls}
            <SlotsSlider 
                bind:value={stats.current.hitdice[cls]}
                label="Hit dice ({cls}, d{stats.class[cls].hitdie})"
                total={Object.keys(stats.class[cls].levels).length}
                inverse
                round
            />
        {/each}
        <div class=rest>
            <!-- <Button 
                label="Short rest"
                icon=⛺
                onclick={evt => longRest(stats)}
                confirmation
            /> -->
            <Button 
                label="Long rest"
                icon=🌙
                onclick={evt => longRest(stats)}
                confirmation
            />
        </div>
    </div>
    {#if stats.current.damage >= total}
        <DeathSavesCtrl />
    {/if}
</div>

<style>
    .health-ctrl {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: .25rem;
        margin: 1rem 0;
    }
    .health-stepper {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: .25rem;
    }

    .ctrls {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        margin-top: .5rem;
    }

    .rest {
        display: flex;
        flex-direction: row;
        align-items: start;
    }
</style>
