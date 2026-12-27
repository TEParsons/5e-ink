<script>
    import { Card } from "@svelte/einkui/card";
    import { TextInput, NumberInput } from "@svelte/einkui/input";
    import { Chips } from "@svelte/einkui/chips";
    import { Select, Option } from "@svelte/einkui/select";
    import { Button } from "@svelte/einkui/button";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { getCharacter } from "$lib/character";
    import { AttackView } from "$lib/views";
    import { polarity } from "$lib/utils";
    import { sentenceCase } from "text-case";

    let {
        spell=$bindable(),
        remove=() => {},
        cantrip=false
    } = $props()

    let character = $derived(
        getCharacter()
    )

    $effect(() => {
        if (!spell.time) spell.time = {}
    })
</script>

<Card
    comfy
>
    <div class=ctrls>
        <TextInput 
            label=Name
            bind:value={spell.name}
        />
        {#if !cantrip}
            <Select
                label=Level
                bind:selection={spell.level}
            >
                {#each ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"] as lvl}
                    <Option
                        value={lvl}
                        label={sentenceCase(lvl)}
                        stretch
                        comfy
                    />
                {/each}
            </Select>
        {/if}
        <Select
            label="School"
            bind:selection={spell.school}
        >
            {#each ["abjuration", "conjuration", "divination", "enchantment", "evocation", "illusion", "necromancy", "transmutation"] as school}
                <Option 
                    value={school}
                    label={school}
                    stretch
                    comfy
                />
            {/each}
        </Select>
        Range
        <div class=horiz-ctrls>
            <Select
                bind:selection={
                    () => !isNaN(Number(spell.distance)) ? 0 : spell.distance,
                    (value) => spell.distance = value
                }
            >
                <Option 
                    value=self
                    label=Self
                />
                <Option 
                    value=touch
                    label=Touch
                />
                <Option 
                    value=0
                    label=Number
                />
            </Select>
            {#if !isNaN(Number(spell.distance))}
                <NumberInput 
                    bind:value={spell.distance}
                />ft.
            {/if}
        </div>
        Area of effect
        <div class=horiz-ctrls>
            <Select
                bind:selection={spell.aoe.type}
            >
                {#each [
                    "targets",
                    "radius",
                    "cube",
                    "cone",
                    "cylinder",
                    "line",
                    "rectangle"
                ] as aoeType}
                    <Option 
                        value={aoeType}
                        label={sentenceCase(aoeType)}
                    />
                {/each}
            </Select>
            {#if ["targets", "radius", "cube", "cone"].includes(spell.aoe.type)}
                <NumberInput 
                    bind:value={spell.aoe.size}
                />
                {#if spell.aoe.type === "targets"}
                    targets
                {:else}
                    ft.
                {/if}
            {:else if ["line", "rectangle", "cylinder"].includes(spell.aoe.type)}
                <NumberInput 
                    bind:value={spell.aoe.size.wide}
                />ft. 
                x 
                <NumberInput 
                    bind:value={spell.aoe.size.long}
                />ft.
            {/if}
        </div>
        <Chips 
            bind:value={spell.aoe.requires}
            options={["visible", "audible"]}
            label="Requires target to be..."
            unique
        />
        {#if spell.time}
            Casting time
            <div class=horiz-ctrls>
                <NumberInput 
                    bind:value={spell.time.amount}
                />
                <Select
                    bind:selection={spell.time.type}
                >
                    <Option 
                        value="action"
                        label="Action"
                        initial
                    />
                    <Option 
                        value="bonusaction"
                        label="Bonus action"
                        initial
                    />
                    <Option 
                        value="reaction"
                        label="Reaction"
                        initial
                    />
                </Select>
            </div>
        {/if}
        <Chips 
            label="Components"
            bind:value={spell.components}
            options={["V", "S", "M"]}
            unique
        />
        <TextInput 
            label="Description"
            bind:value={spell.description}
            lines=10
        />
    </div>
</Card>

<style>
    .ctrls {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
    .horiz-ctrls {
        display: flex;
        flex-direction: row;
        align-items: end;
        gap: .5rem;
    }
    .horiz-ctrls > :global(.container) {
        flex-grow: 1;
    }
</style>