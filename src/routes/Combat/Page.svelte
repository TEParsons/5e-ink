<script>
    import { getContext } from "svelte";
    
    import HealthCtrl from "./HealthCtrl.svelte";
    import DeathSavesCtrl from "./DeathSavesCtrl.svelte";
    import { TraitView, SpellView, ActionView, AttackView, ItemView } from "$lib/views";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { Icon } from "@svelte/einkui/icon";
    import { Label } from "@svelte/einkui/label";
    import { Card } from "@svelte/einkui/card";
    import { DetailsButton } from "@svelte/einkui/details";
    import { SlotsSlider, ProgressSlider } from "@svelte/einkui/slider";
    import { Button } from "@svelte/einkui/button";
    import { getCharacter } from "$lib/character";
    import { 
        polarity,
        score2modifier,
        getScore,
        getArmourClass,
        getMovement,
        movementIcons,
        sourceIcons 
    } from "$lib/utils.js";

    let character = $derived(getCharacter());

    let options = $state({
        showSpells: false
    })
    
    // function to filter according to showing spells status
    let filterSpells = action => options.showSpells || action.source !== "spell"
    // split actions by time
    let actions = $derived(character.actions.filter(
        action => action.time?.type === "action"
    ).filter(filterSpells))
    let bonusactions = $derived(character.actions.filter(
        action => action.time?.type === "bonusaction"
    ).filter(filterSpells))
    let reactions = $derived(character.actions.filter(
        action => action.time?.type === "reaction"
    ).filter(filterSpells))
</script>

<section id=stats>
    <Card
        header=Armour
        center
        comfy
    >
        <span style:font-size=1.5rem>
            {character.ac}
        </span>
    </Card>
    <Card
        header=Initiative
        center
        comfy
    >
        <span style:font-size=1.5rem>
            {polarity(character.abilities.dex.modifier)}
        </span>
    </Card>
    <Card
        header=Movement
        center
        comfy
    >
        {#each Object.entries(character.movement) as [key, value]}
            {#if value && value > 0}
                <span
                    style:font-size={key === "walk" ? "1.5em" : "inherit"}
                >
                    <Icon
                        src={movementIcons[key]}
                    />
                    {value}ft.
                </span>
            {/if}
        {/each}
    </Card>
</section>

<section id=health>
    <HealthCtrl />
    <div class=healing>
        {#each Object.keys(character.class) as cls}
            <SlotsSlider 
                bind:value={character.current.hitdice[cls]}
                label="Hit dice ({cls}, d{character.class[cls].hitdie})"
                total={Object.keys(character.class[cls].levels).length}
                inverse
                round
            />
        {/each}
        <div class=rest>
            <!-- <Button 
                label="Short rest"
                icon=⛺
                onclick={evt => character.shortRest(stats)}
                confirmation
            /> -->
            <Button 
                label="Long rest"
                icon=🌙
                onclick={evt => character.longRest()}
                confirmation
            />
        </div>
    </div>
</section>

{#if character.current.damage >= character.maxhealth}
    <section id=deathsaves>
        <h3>Death saves</h3>
        <DeathSavesCtrl />
    </section>
{/if}

<section id=traits>
    <h3>Traits</h3>
    <Array
        flush
    >
        {#each character.traits.filter(trait => trait.tags?.includes("combat")) as trait}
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

{#if actions.length || attacks.length}
    <section id=actions>
        <h3>Actions</h3>
        <Array
            flush
        >
            {#each character.attacks as attack}
                <ArrayItem>
                    <DetailsButton
                        label={attack.name}
                        title={attack.name}
                        icon={sourceIcons[attack.source]}
                        stretch
                        square
                        ghost
                    >
                        <AttackView 
                            attack={attack}
                        />
                    </DetailsButton>
                </ArrayItem>
            {/each}
            {#each actions as action}
                <ArrayItem>
                    <DetailsButton
                        label={action.name}
                        title={action.name}
                        icon={sourceIcons[action.source]}
                        stretch
                        square
                        ghost
                    >
                        {#if action.source === "spell" || action.source === "cantrip"}
                            <SpellView 
                                spell={action}
                            />
                        {:else}
                            <ActionView 
                                action={action}
                            />
                        {/if}
                    </DetailsButton>
                </ArrayItem>
            {/each}
        </Array>
    </section>
{/if}

{#if bonusactions.length}
    <section id=bonusactions>
        <h3>Bonus Actions</h3>
        <Array
            flush
        >
            {#each bonusactions as action}
                <ArrayItem>
                    <DetailsButton
                        label={action.name}
                        title={action.name}
                        icon={sourceIcons[action.source]}
                        stretch
                        square
                        ghost
                    >
                        {#if action.source === "spell" || action.source === "cantrip"}
                            <SpellView 
                                spell={action}
                            />
                        {:else}
                            <ActionView 
                                action={action}
                            />
                        {/if}
                    </DetailsButton>
                </ArrayItem>
            {/each}
        </Array>
    </section>
{/if}

{#if reactions.length}
    <section id=reactions>
        <h3>Reactions</h3>
        <Array
            flush
        >
            {#each reactions as action}
                <ArrayItem>
                    <DetailsButton
                        label={action.name}
                        title={action.name}
                        icon={sourceIcons[action.source]}
                        stretch
                        square
                        ghost
                    >
                        {#if action.source === "spell" || action.source === "cantrip"}
                            <SpellView 
                                spell={action}
                            />
                        {:else}
                            <ActionView 
                                action={action}
                            />
                        {/if}
                    </DetailsButton>
                </ArrayItem>
            {/each}
        </Array>
    </section>
{/if}

<section id=options>
    <Checkbox 
        label="Show spells?"
        bind:checked={options.showSpells}
        round
    />
</section>

<style>
    #stats {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        text-align: center;
        gap: 1rem;
    }
    #health {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: .5rem;
    }
    .healing {
        display: flex;
        flex-direction: row;
        align-items: start;
        justify-content: space-between;
    }
    #options {
        margin: 1rem 0;
    }
    .rest {
        display: flex;
        flex-direction: column;
        align-items: end;
    }
</style>