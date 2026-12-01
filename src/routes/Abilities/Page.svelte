<script>
    import { TraitView } from "$lib/views";
    import { Icon } from "@svelte/einkui/icon";
    import { Card } from "@svelte/einkui/card";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { Button } from "@svelte/einkui/button";
    import { DetailsButton } from "@svelte/einkui/details";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { Chips } from "@svelte/einkui/chips";
    import { getContext } from "svelte";
    import { getCharacter } from "$lib/character";
    import { sentenceCase } from "text-case";
    import { polarity, sourceIcons } from "$lib/utils";

    let character = $derived(
        getCharacter()
    )
</script>

<section id=ability-scores>
    {#each Object.keys(character.abilities) as key}       
        <Card
            header={sentenceCase(key)}
            center
            comfy
        >
            <span style:font-size=1.5rem>
                {polarity(character.abilityModifiers[key])}
            </span>
            {#if character.proficiencies.saves?.[key]}
                {polarity(
                    character.abilityModifiers[key] + character.proficiencies.saves[key] * character.proficiency
                )} to saves
            {/if}
            <span style:color=var(--einkui-color-mantle)>
                {character.abilities[key]}
            </span>
        </Card>
    {/each}
    <i style:grid-column-start=2>
        Proficiency {polarity(character.proficiency)}
    </i>
</section>

<section id=skills>
    <h3>Skills</h3>
    <Array
        edgeless
        comfy
    >
        {#each Object.entries(character.skillBases) as [key, base]}
            <ArrayItem>
                <Checkbox
                    aria-label={sentenceCase(key)}
                    checked={character.proficiencies.skills[key]}
                    half
                    double
                    round
                    small
                    readonly
                >
                    {#snippet label()}
                        <div class=skill-score-label>
                            <b>{polarity(character.skillModifiers[key])}</b>
                            <span>{sentenceCase(key)} ({sentenceCase(character.skillBases[key])})</span>
                        </div>
                    {/snippet}
                </Checkbox>
            </ArrayItem>
        {/each}
    </Array>
</section>

<section id=traits>
    <h3>Traits</h3>
    <Array
        flush
    >
        {#each character.traits.filter(trait => trait.tags?.includes("narrative")) as trait}
            <ArrayItem>
                <DetailsButton
                    label={trait.name}
                    title={trait.name}
                    icon={sourceIcons[trait.source]}
                    stretch
                    square
                    ghost
                >
                    <TraitView 
                        trait={trait}
                    />
                </DetailsButton>
            </ArrayItem>
        {/each}
    </Array>
</section>

<section id=pools>
    <h3>Pools</h3>
    {#each Object.keys(character.current.hitdice) as cls}
        <SlotsSlider 
            label="**Hit dice ({cls})**"
            bind:value={character.current.hitdice[cls]}
            total={Object.keys(character.class[cls].levels).length}
            inverse
            round
        />
    {/each}
    {#each Object.entries(character.pools) as [index, pool]}
        <SlotsSlider 
            label="**{pool.name}**"
            bind:value={character.current.pools[index]}
            total={pool.total}
            inverse
            round
        />
    {/each}
</section>

<section id=proficiencies>
    <h3>Proficiencies</h3>
    {#each Object.entries(character.proficiencies) as [key, profs]}
        {#if !["skills", "saves"].includes(key)}
            <Chips
                label="**{sentenceCase(key)}**"
                value={Object.entries(profs || {}).filter(([key, score]) => score).map(([key, score]) => sentenceCase(key))}
                readonly
            />
        {/if}
    {/each}
</section>

<style>
    #ability-scores {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        text-align: center;
        gap: 1rem;
    }

    #pools,
    #proficiencies {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .skill-score-label {
        display: flex;
        flex-direction: row;
        gap: .5rem;
    }
</style>