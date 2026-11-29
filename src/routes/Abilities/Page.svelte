<script>
    import { getContext } from "svelte";
    import { Icon } from "@svelte/einkui/icon";
    import AbilityScore from "./AbilityScores.svelte";
    import SkillScore from "./SkillScore.svelte";
    import { TraitView } from "$lib/views";
    import { Button } from "@svelte/einkui/button";
    import { DialogButton } from "@svelte/einkui/dialog";
    import { DetailsButton } from "@svelte/einkui/details";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { Chips } from "@svelte/einkui/chips";
    import { actualize, getAllSkills, getAdvancements, getProficiencies, sourceIcons, getPools, sentenceCase } from "$lib/utils";
    import { totalLevels, level2proficiency } from "$lib/utils";

    let stats = getContext("stats")

    let test = $state(["common", "dwarvish"])
</script>

<div class=page>
    <div id=ability-scores>
        {#each Object.keys(stats.scores) as key}
            <AbilityScore
                id={key}
            />
        {/each}
    </div>

    <Array
        label="### Skills"
        edgeless
        comfy
    >
        {#each Object.keys(getAllSkills(stats)) as key}
            <ArrayItem>
                <SkillScore
                    id={key}
                />
            </ArrayItem>
        {/each}
        <i>(Proficiency: +{level2proficiency(totalLevels(stats.class))})</i>
    </Array>

    <Array
        label="### Traits"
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
</div>

<style>
    .page {
        display: grid;
        gap: 1rem;
        margin: auto;
        max-width: 20cm;
        padding: 1rem;
    }
    #ability-scores {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        justify-content: stretch;
        gap: 1rem;
    }
    #skill-scores {
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        gap: .5rem;
        padding: .5rem;
        box-sizing: border-box;
        border: 1px solid var(--overlay);
        border-radius: .5rem;
    }
    .proficiencies {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }

    .traits-ctrl {
        display: flex;
        flex-direction: column;
        align-items: stretch;
    }

    .pools-ctrl {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
    .pool-ctrl {
        display: flex;
        flex-direction: row;
        gap: .5rem;
    }
</style>