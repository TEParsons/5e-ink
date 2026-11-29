<script>
    import { getContext } from "svelte";
    import { totalLevels, score2modifier, level2proficiency, getProficiencies, getScore } from "$lib/utils";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { Card } from "@svelte/einkui/card";
    import Label from "@svelte/einkui/label/Label.svelte";

    let {
        id
    } = $props()

    let stats = getContext("stats")

    let label = {
        str: "Str",
        con: "Con",
        dex: "Dex",
        int: "Int",
        wis: "Wis",
        chr: "Chr"
    }[id]
    
    let proficiency = $derived(
        level2proficiency(
            totalLevels(stats.class)
        )
    )

    let modifier = $derived(
        score2modifier(getScore(stats, id))
    )

    let save = $derived(
        modifier + (getProficiencies(stats, "saves").includes(id) ? proficiency : 0)
    )
</script>


<Card
    center
    comfy
>
    {#snippet header()}
        <Label
            value={label}
            for={id}
        />
    {/snippet}
    <output
        style:font-size=1.5rem;
        for={id}
    >
        {modifier >= 0 ? `+${modifier}` : `${modifier}`}
    </output>
    {#if getProficiencies(stats, "saves").includes(id)}
        <div class=saves>
            <output
                class=save
                for={id}
            >
                {save >= 0 ? `+${save}` : `${save}`} to saves
            </output>
        </div>
    {/if}
    <div style:color="var(--einkui-color-mantle)">
        {getScore(stats, id)}
    </div>
    
</Card>

<style>
    .score,
    .saves {
        display: flex;
        flex-direction: row;
        gap: .25rem;
        margin-bottom: .25rem;
    }
    .score {
        align-items: flex-end;
    }
    .saves {
        align-items: center;
    }
</style>