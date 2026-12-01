<script>
    import { TraitView } from "$lib/views";
    import { Icon } from "@svelte/einkui/icon";
    import { Card } from "@svelte/einkui/card";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { Button } from "@svelte/einkui/button";
    import { DialogButton } from "@svelte/einkui/dialog";
    import { DetailsButton } from "@svelte/einkui/details";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { Chips } from "@svelte/einkui/chips";
    import { getContext } from "svelte";
    import { sentenceCase } from "text-case";
    import { getCharacter } from "$lib/character";
    import { 
        actualize,
        totalLevels, 
        score2modifier, 
        getAllSkills,
        getProficiencies, 
        getAdvancements,
        getSkillMultiplier,
        getScore, 
        polarity, 
        sourceIcons,
        getPools
    } from "$lib/utils";

    let stats = getContext("stats")
    let character = $derived(
        getCharacter()
    )
    $inspect(character.advancements, character.abilityModifiers, character.skillModifiers)
</script>

<section id=ability-scores>
    {#each Object.keys(character.abilities) as key}
        {@const modifier = Math.floor(character.abilities[key] / 2) - 5}
        {@const save = character.abilityModifiers[key] + (character.proficiencies.saves?.[key] || 0) * character.proficiency}
        
        <Card
            header={sentenceCase(key)}
            center
            comfy
        >
            <span style:font-size=1.5rem>
                {polarity(character.abilityModifiers[key])}
            </span>
            {#if save !== character.abilityModifiers[key]}
                {polarity(save)} to saves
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
        {#each Object.entries(getAdvancements(stats, false)) as [source, advancements]}
            {#each advancements as advancement}
                {#each Object.entries(advancement.traits || []) as [i, trait]}
                    {#if trait?.tags?.includes("narrative")}
                        <ArrayItem>
                            <DetailsButton
                                label={trait.name}
                                title={trait.name}
                                icon={sourceIcons[source]}
                                stretch
                                square
                                ghost
                            >
                                <TraitView 
                                    bind:trait={advancement.traits[i]}
                                />
                            </DetailsButton>
                        </ArrayItem>
                    {/if}
                {/each}
            {/each}
        {/each}
    </Array>
</section>

<Array
    label="### Pools"
    comfy
    ghost
>
    <!-- hit dice -->
    {#each Object.keys(stats.class) as cls}
        <ArrayItem>
            <SlotsSlider 
                label="**Hit dice ({cls})**"
                bind:value={stats.current.hitdice[cls]}
                total={Object.keys(stats.class[cls].levels).length}
                inverse
                round
            />
        </ArrayItem>
    {/each}
    <!-- pools -->
    {#each Object.entries(getPools(stats)) as [index, pool]}
        <ArrayItem>
            <SlotsSlider 
                label="**{pool.name}**"
                bind:value={stats.current.pools[index]}
                total={pool.total}
                inverse
                round
            />
        </ArrayItem>
    {/each}
</Array>

<Array 
    label="### Proficiencies"
    comfy
    ghost
>
    <ArrayItem>
        <Chips
            label="**Languages**"
            value={getProficiencies(stats, "languages").map(label => sentenceCase(label))}
            readonly
        />
    </ArrayItem>
    <ArrayItem>
        <Chips
            label="**Tools**"
            value={getProficiencies(stats, "tools").map(label => sentenceCase(label))}
            readonly
        />
    </ArrayItem>
    <ArrayItem>
        <Chips 
            label="**Weapons**"
            value={getProficiencies(stats, "weapons").map(label => sentenceCase(label))}
            readonly
        />
    </ArrayItem>
    <ArrayItem>
        <Chips 
            label="**Armour**"
            value={getProficiencies(stats, "armour").map(label => sentenceCase(label))}
            readonly
        />
    </ArrayItem>
</Array>    

<style>
    #ability-scores {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        text-align: center;
        gap: 1rem;
    }

    .skill-score-label {
        display: flex;
        flex-direction: row;
        gap: .5rem;
    }
</style>