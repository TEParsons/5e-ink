<script>
    import { getContext } from "svelte";
    import { getMaxHealth, longRest } from "$lib/utils.js";
    import { NumberInput } from "@svelte/einkui/input";
    import { Stepper } from "@svelte/einkui/stepper";
    import { Button } from "@svelte/einkui/button";
    import { getCharacter } from "$lib/character";
    import { SlotsSlider, ProgressSlider } from "@svelte/einkui/slider";
    import DeathSavesCtrl from "./DeathSavesCtrl.svelte";
    import { current } from "$lib/characters";

    let stats = getContext("stats")
    let character = $derived(getCharacter())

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

    // make temp hp only update when hp is set
    let temphp = $state.raw(0)

    let deathSaves = $state(4)
</script>

<ProgressSlider 
    bind:value={stats.current.damage}
    label="### Health"
    total={character.maxhealth}
    inverse
    overflow
    readonly
>
    {#snippet ctrls()}
        <div class=health-stepper>
            <NumberInput 
                title="Health"
                bind:value={
                    () => character.maxhealth - character.current.damage,
                    value => character.current.damage = character.maxhealth - value
                }
                onopen={evt => temphp = character.current.hptemp}
                onclose={evt => {
                    if (evt === "OK") {
                        character.current.hptemp = $state.snapshot(temphp)
                    }
                }}
                max={character.maxhealth}
                min={0}
                large
            >
                {#if temphp > 0}
                    Temporary HP:
                    <Stepper 
                        bind:value={temphp}
                        bind:initial={character.current.hptemp}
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
            / {character.maxhealth}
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


<style>
    .health-stepper {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: .25rem;
    }
</style>
