<script>
    import { getContext } from "svelte";
    import { totalLevels, score2modifier, level2proficiency, getProficiencies, getScore, sentenceCase } from "$lib/utils";
    import { TextCtrl, EditToggle, MarkdownCtrl, Break } from "$lib/ui/ctrls";
    import AttackSchema from "$lib/schemas/attack.schema.json";
    import { recursiveDefaults } from "$lib/schemas";
    import { Select, Option } from "@svelte/einkui/select";

    let stats = getContext("stats");
    let prefs = getContext("prefs");

    let {
        attack=$bindable(),
        edit=prefs.edit
    } = $props();

    // proficiency bonus derived from total levels and weapon type proficiency
    let proficiency = $derived(
        Math.floor(
            level2proficiency(
                totalLevels(stats.class)
            ) * getProficiencies(stats, "weapons").includes(attack.weapontype)
        )
    )
    // modifier to damage (add proficiency for modifier to hit)
    let modifier = $derived(
        score2modifier(
            getScore(stats, attack.attackstat) 
        )
    )
</script>

{#if attack.description || edit}
    <MarkdownCtrl
        bind:value={attack.description}
        edit={edit}
    />
{/if}

<p>
    <i>
        <b>{attack.name}.</b> {attack.distance.range ? "Ranged" : "Melee"} weapon attack:
    </i>
    {#if modifier + proficiency >= 0}
        +{modifier + proficiency}
    {:else}
        -{modifier + proficiency}
    {/if}
    to hit, 
    {#if attack.distance.range || edit}
        range {attack.distance.range} ft. / {attack.distance.maxrange}ft.
    {/if}
    {#if !attack.distance.range || edit}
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
    {#if modifier > 0}
        +{modifier}
    {:else if modifier < 0}
        {modifier}
    {/if}
    {attack.damage.type} damage.
</p>

<style>
    p {
        margin-top: 0;
        margin-bottom: .5em;
    }
</style>
