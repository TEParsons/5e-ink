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

{#snippet timeCtrl(time)}
    <div class=horiz-ctrls>
        {#each ["seconds", "minutes", "hours", "days"] as key}
           {#if key in time}
                <NumberInput 
                    label={sentenceCase(key)}
                    bind:value={time[key]}
                />
            {:else}
                <Button 
                    label="Add {key}"
                    onclick={evt => time[key] = 0}
                />
           {/if}
        {/each}
    </div>
{/snippet}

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
                {#if ["action", "bonusaction", "reaction"].includes(spell.time.type)}
                    <NumberInput 
                        bind:value={spell.time.amount}
                    />
                {/if}
                <Select
                    bind:selection={
                        () => spell.time.type,
                        (value) => {
                            spell.time.type = value
                            if (value === "time" && typeof spell.time.amount !== "object") {
                                spell.time.amount = {}
                            }
                        }
                    }
                >
                    <Option 
                        value="action"
                        label="Action"
                        initial
                    />
                    <Option 
                        value="bonusaction"
                        label="Bonus action"
                    />
                    <Option 
                        value="reaction"
                        label="Reaction"
                    />
                    <Option 
                        value="time"
                        label="Time"
                    />
                </Select>
            </div>
            {#if spell.time.type === "time" && typeof spell.time.amount === "object"}
                {@render timeCtrl(spell.time.amount)}
            {/if}
        {/if}
        <Checkbox 
            label="Ritual casting?"
            bind:checked={
                () => "ritual" in spell.time,
                (value) => {
                    if (value) {
                        spell.time.ritual = {}
                    } else {
                        delete spell.time.ritual
                    }
                }
            }
        />
        {#if spell.time.ritual}
            {@render timeCtrl(spell.time.ritual)}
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