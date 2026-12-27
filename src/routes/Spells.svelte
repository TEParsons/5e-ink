<script>
    import { getContext } from "svelte";
    import { sentenceCase } from "text-case";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { DetailsButton } from "@svelte/einkui/details";
    import { Card } from "@svelte/einkui/card";
    import { SpellView } from "$lib/views";
    import { getCharacter } from "$lib/character";
    import { polarity } from "$lib/utils";

    let stats = getContext("stats");
    let prefs = getContext("prefs");

    let character = $derived(getCharacter());

    let timeLabels = {
        action: "Action",
        bonusaction: "Bonus Action",
        reaction: "Reaction"
    }

    // spellcasting ability for each class
    let spellcasting = $derived(
        Object.entries(character.class).map(
            ([cls, stats]) => [cls, character.abilities[stats.spellcasting] || {}]
        )
    )

    $inspect(character.spells)
</script>

<section id=stats>
    <Card 
        header=Modifier
        center
        comfy
    >
        {#each spellcasting as [cls, {modifier}]}
            <span>
                <span style:font-size=1.5rem>
                    {polarity(modifier)}
                </span>
                {#if Object.keys(spellcasting).length > 1}
                    ({cls})
                {/if}
            </span>
        {/each}
    </Card>

    <Card 
        header=Attack
        center
        comfy
    >
        {#each spellcasting as [cls, {modifier}]}
            <span>
                <span style:font-size=1.5rem>
                    {polarity(modifier + character.proficiency)}
                </span>
                {#if Object.keys(spellcasting).length > 1}
                    ({cls})
                {/if}
            </span>
        {/each}
    </Card>

    <Card 
        header="Save DC"
        center
        comfy
    >
        {#each spellcasting as [cls, {modifier}]}
            <span>
                <span style:font-size=1.5rem>
                    {8 + modifier + character.proficiency}
                </span>
                {#if Object.keys(spellcasting).length > 1}
                    ({cls})
                {/if}
            </span>
        {/each}
    </Card>
</section>

{#each Object.entries(character.spells) as [level, spells]}
    <section id={level}>
        <div class=level-header>
            {#if level === "cantrip"}
                <h3>Cantrips</h3>
            {:else}
                <h3>{sentenceCase(level)} level</h3>
                <SlotsSlider 
                    bind:value={character.current.spellslots[level]}
                    total={character.spellslots[level]}
                    inverse
                    round
                />
            {/if}
        </div>
        <Array
            flush
        >
            {#each spells as spell}
                <ArrayItem>
                    {@const timeLbl = `${spell.time.amount} ${timeLabels[spell.time.type] || sentenceCase(spell.time.type)}`}
                    <DetailsButton
                        title={spell.name}
                        stretch
                        square
                        ghost
                    >
                        {#snippet label()}
                            <div class=spell-summary>
                                <span>{spell.name}</span> <span>{spell.time.amount} {timeLabels[spell.time.type] || sentenceCase(spell.time.type)}</span>
                            </div>
                        {/snippet}
                        
                        <SpellView 
                            spell={spell}
                        />
                        
                    </DetailsButton>
                </ArrayItem>
            {/each}
        </Array>
    </section>
{/each}

<style>
    #stats {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        text-align: center;
        gap: 1rem;
    }
    .level-header {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
    }
    .spell-summary {
        display: flex;
        flex-direction: row;
        gap: .5rem;
        justify-content: space-between;
        width: 100%;
    }
</style>