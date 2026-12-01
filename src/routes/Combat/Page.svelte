<script>
    import { getContext } from "svelte";
    
    import HealthCtrl from "./HealthCtrl.svelte";
    import { TraitView, SpellView, ActionView, AttackView, ItemView } from "$lib/views";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { Icon } from "@svelte/einkui/icon";
    import { Label } from "@svelte/einkui/label";
    import { Card } from "@svelte/einkui/card";
    import { DetailsButton } from "@svelte/einkui/details";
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

    let stats = getContext("stats");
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
            {getArmourClass(stats)}
        </span>
    </Card>
    <Card
        header=Initiative
        center
        comfy
    >
        <span style:font-size=1.5rem>
            {polarity(score2modifier(getScore(stats, "dex")))}
        </span>
    </Card>
    <Card
        header=Movement
        center
        comfy
    >
        {#each Object.entries(getMovement(stats)) as [key, value]}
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
</section>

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
                        <ActionView 
                            action={action}
                        />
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
                        <ActionView 
                            action={action}
                        />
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
                        <ActionView 
                            action={action}
                        />
                    </DetailsButton>
                </ArrayItem>
            {/each}
        </Array>
    </section>
{/if}

<div class=ctrls>
    <Checkbox 
        label="Show spells?"
        bind:checked={options.showSpells}
        round
    />
</div>

<style>
    #stats {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        text-align: center;
        gap: 1rem;
    }
    .ctrls {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        margin: 1rem;
    }
</style>