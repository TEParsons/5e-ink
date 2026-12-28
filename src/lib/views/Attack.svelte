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

    let masteries = {
        "cleave": {
            "name": "Cleave",
            "description": "When you hit a creature with a melee attack roll using this weapon, you can make another melee attack with it against a second creature within 5 feet of the first and within your reach. On a hit, the second creature takes the weapon's damage, without your ability modifier unless that modifier is negative. Once per turn."
        },
        "graze": {
            "name": "Graze",
            "description": "When your attack roll with this weapon misses a creature, it still takes damage equal to the ability modifier you used for the attack. The damage is the same type as the weapon's."
        },
        "nick": {
            "name": "Nick",
            "description": "The extra attack granted by the Light property can be made as part of the Attack action instead of as a Bonus Action. Once per turn."
        },
        "push": {
            "name": "Push",
            "description": "When you hit a creature that is Large or smaller with this weapon, you can push it up to 10 feet straight away from you, with no saving throw."
        },
        "sap": {
            "name": "Sap",
            "description": "When you hit a creature with this weapon, it has Disadvantage on its next attack roll before the start of your next turn."
        },
        "slow": {
            "name": "Slow",
            "description": "When you hit a creature with this weapon and damage it, you can reduce its Speed by 10 feet until the start of your next turn. Multiple hits do not reduce it further."
        },
        "topple": {
            "name": "Topple",
            "description": "When you hit a creature with this weapon, you can force it to make a Constitution saving throw (DC 8 + your Proficiency Bonus + the ability modifier used for the attack). On a failure, it has the Prone condition."
        },
        "vex": {
            "name": "Vex",
            "description": "When you hit a creature with this weapon and damage it, you have Advantage on your next attack roll against that creature before the end of your next turn."
        }
    }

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
{#if attack.mastery}
    <b>Mastery ({masteries[attack.mastery].name})</b>: {masteries[attack.mastery].description}
{/if}

<style>
    p {
        margin-top: 0;
        margin-bottom: .5em;
    }
</style>
