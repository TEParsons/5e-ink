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

    let character = $derived(
        getCharacter()
    )

    let {
        attack=$bindable(),
        remove=() => {}
    } = $props()

    $effect(() => {
        if (!attack.distance) attack.distance = {reach: 5}
        if (!attack.damage) attack.damage = []
    })
    // figure out attack type of distance
    let attacktype = $derived(attack?.distance?.range ? "ranged" : "melee")
</script>

<Card
    comfy
>
    <div class=ctrls>
        <TextInput 
            label=Name
            bind:value={attack.name}
        />
        <Select
            label="Weapon type"
            bind:selection={attack.weapontype}
        >
            {#each ["unarmed", "improvised", "simple", "martial", "spell"] as weapontype}
                <Option 
                    value={weapontype}
                    label={sentenceCase(weapontype)}
                    stretch
                    comfy
                />
            {/each}
        </Select>
        {#if attack.mastery}
            <Select
                label="Mastery"
                bind:selection={attack.mastery}
            >
                {#each ["cleave", "graze", "nick", "push", "sap", "slow", "topple", "vex"] as mastery}
                    <Option 
                        value={mastery}
                        label={sentenceCase(mastery)}
                    />
                {/each}
                <Option 
                    value={undefined}
                    label=None
                />
            </Select>
        {:else}
            <Button 
                label="+ Add mastery"
                onclick={evt => attack.mastery = "cleave"}
            />
        {/if}
        <Select
            label="Attack stat"
            bind:selection={attack.attackstat}
        >
            {#each ["str", "con", "dex", "int", "wis", "chr"] as attackstat}
                <Option 
                    value={attackstat}
                    label={sentenceCase(attackstat)}
                    stretch
                    comfy
                />
            {/each}
        </Select>
        {#if attack.distance}
            <Select
                label="Attack type"
                bind:selection={
                    () => attacktype,
                    (value) => {
                        if (value === "ranged") {
                            attack.distance.range = 60
                            attack.distance.maxrange = 120
                            delete attack.distance.thrown
                        } else {
                            delete attack.distance.range
                            delete attack.distance.maxrange
                        }
                    }
                }
            >
                {#each ["ranged", "melee"] as value}
                    <Option 
                        value={value}
                        label={sentenceCase(value)}
                        stretch
                        comfy
                    />
                {/each}
            </Select>
            <div class=horiz-ctrls>
                <NumberInput 
                    label="{attacktype === "ranged" ? "Area of effect" : "Reach"} (ft)"
                    bind:value={attack.distance.reach}
                />
                {#if attacktype === "ranged"}
                    <NumberInput 
                        label="Range (ft)"
                        bind:value={attack.distance.range}
                    />
                    <NumberInput 
                        label="Max range (ft)"
                        bind:value={attack.distance.maxrange}
                    />
                {/if}
            </div>
            {#if attacktype === "melee"}
                <Checkbox 
                    label="Thrown?"
                    bind:checked={
                        () => attack.distance.thrown !== undefined,
                        (value) => {
                            if (value) {
                                attack.distance.thrown = {
                                    reach: 0,
                                    range: 30,
                                    maxrange: 60
                                }
                            } else {
                                delete attack.distance.thrown
                            }
                        }
                    }
                />
                {#if attack.distance.thrown !== undefined}
                    <div class=horiz-ctrls>
                        <NumberInput 
                            label="Area of effect (ft)"
                            bind:value={attack.distance.thrown.reach}
                        />
                        <NumberInput 
                            label="Range (ft)"
                            bind:value={attack.distance.thrown.range}
                        />
                        <NumberInput 
                            label="Max range (ft)"
                            bind:value={attack.distance.thrown.maxrange}
                        />
                    </div>
                {/if}
            {/if}
        {/if}
        {#if attack.damage}
            {#each attack.damage as damage}
                <div class=horiz-ctrls>
                    <NumberInput 
                        label="Damage die"
                        bind:value={damage.dice.quantity}
                        large
                    />
                    <Select
                        bind:selected={damage.dice.die}
                    >
                        {#each ["d4", "d6", "d8", "d10", "d12", "d20", "d100"] as die}
                            <Option 
                                value={die}
                                label={sentenceCase(die)}
                                stretch
                                comfy
                            />
                        {/each}
                    </Select>
                    {#if damage.modifier}
                        {polarity(character.abilities[attack.attackstat]?.modifier)}
                    {/if}
                    +
                    <NumberInput 
                        label="Extra damage"
                    />
                    <Select
                        label="Damage type"
                        bind:selected={damage.type}
                    >
                        {#each ["acid", "bludgeoning", "cold", "fire", "force", "lightning", "necrotic", "piercing", "poison", "psychic", "radiant", "slashing", "thunder"] as damagetype}
                            <Option 
                                value={damagetype}
                                label={sentenceCase(damagetype)}
                                stretch
                                comfy
                            />
                        {/each}
                    </Select>
                </div>
                <Checkbox 
                    label="Apply modifier?"
                    bind:checked={damage.modifier}
                    vertical
                />
            {/each}
            <Button 
                label="+ Add damage"
                onclick={evt => attack.damage.push({dice: {}})}
            />
        {/if}

        <TextInput 
            label=Description
            bind:value={attack.description}
            lines=10
        />
        <blockquote>
            {#if attack.distance && attack.damage}
                <AttackView attack={attack} />
            {/if}
        </blockquote>

        <Button
            label="Remove attack"
            onclick={remove}
            confirmation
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