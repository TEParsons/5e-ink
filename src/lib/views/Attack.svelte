<script>
    import { Text } from "@svelte/einkui/text";
    import AttackSchema from "$lib/schemas/attack.schema.json";
    import { recursiveDefaults } from "$lib/schemas";
    import { getCharacter } from "$lib/character";
    import { polarity, sentenceCase } from "$lib/utils";

    let character = $derived(getCharacter())

    let {
        attack
    } = $props();
</script>

{#if attack.description}
    <Text
        value={attack.description}
        paragraph
    />
{/if}

<p>
    <i>
        <b>{attack.name}.</b> {attack.distance.range ? "Ranged" : "Melee"} weapon attack:
    </i>
    {polarity(
        character.abilities[attack.attackstat].modifier + character.proficiency * (character.proficiencies[attack.weapontype] || 0)
    )}
    to hit, 
    {#if attack.distance.range}
        range {attack.distance.range} ft. / {attack.distance.maxrange}ft.
    {/if}
    {#if !attack.distance.range}
        reach {attack.distance.reach}ft. 
        {#if attack.distance.thrown}
            ({attack.distance.thrown.range}ft. / {attack.distance.thrown.maxrange}ft. thrown)
        {/if}
    {/if}
    . 
    <i>Hit:</i> 
    {#each Object.keys(AttackSchema.properties.damage.properties.dice.properties) as die}
        {#if attack.damage.dice[die]}
            {attack.damage.dice[die]}{die}
        {/if}
    {/each}
    {polarity(
        character.abilities[attack.attackstat].modifier
    )}
    {attack.damage.type} damage.
</p>

<style>
    p {
        margin-top: 0;
        margin-bottom: .5em;
    }
</style>
