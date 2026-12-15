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

    let damageStr = $derived.by(() => {
        let totals = {}
        // work out totals from all damage specified
        for (let { type, dice, flat, modifier } of attack.damage) {
            // make sure totals has an entry for this damage type
            if (!totals[type]) {
                totals[type] = {
                    dice: {},
                    flat: 0
                }
            }
            // add die
            if (dice) {
                totals[type].dice[dice.die] = (totals[type][dice.die] || 0) + dice.quantity
            }
            // add flat
            totals[type].flat += flat || 0
            // add modifier
            if (modifier) {
                totals[type].flat += character.abilities[attack.attackstat]?.modifier || 0
            }
        }
        // construct array of strings for each damage type
        let output = []
        // iterate through types
        for (let [type, total] of Object.entries(totals)) {
            // start with dice
            let dice = [];
            for (let [die, quantity] of Object.entries(total.dice)) {
                dice.push(`${quantity}${die}`)
            }
            // add to output
            output.push(`${dice.join(" + ")}${total.flat ? polarity(total.flat) : ""} ${type} damage`)
        }
        // stringify
        return output.join(" + ")
    })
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
        character.abilities[attack.attackstat]?.modifier + character.proficiency * (character.proficiencies[attack.weapontype] || 0)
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
    {damageStr}.
</p>

<style>
    p {
        margin-top: 0;
        margin-bottom: .5em;
    }
</style>
