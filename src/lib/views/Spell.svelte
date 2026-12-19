<script>
    import { Text } from "@svelte/einkui/text";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { DialogButton } from "@svelte/einkui/dialog";
    import { Chips } from "@svelte/einkui/chips";
    import { sentenceCase } from "text-case";
    import { onMount } from "svelte";
    import { SpellView } from "$lib/views";
    import { getCharacter } from "$lib/character";

    let {
        spell
    } = $props();

    let levelNames = [
        "first",
        "second",
        "third",
        "fourth",
        "fifth",
        "sixth",
        "seventh",
        "eighth",
        "ninth"
    ]

    let character = $derived(getCharacter())


    // labels for components
    let componentLabels = {
        V: "Verbal",
        S: "Somatic",
        M: "Material"
    }
    // make any changes to a buffer
    let temp = $state({});
    function resetTemp() {
        for (let lvl in character.spellslots) {
            temp[lvl] = $state.snapshot(character.current.spellslots[lvl])
        }
    }
    function applyTemp() {
        for (let lvl in character.spellslots) {
            character.current.spellslots[lvl] = $state.snapshot(temp[lvl])
        }
    }
    onMount(resetTemp)
</script>

<i>
    {sentenceCase(spell.school)}
    {#if spell.level === "cantrip"}
        cantrip
    {:else}
        spell ({sentenceCase(spell.level)} level)
    {/if}
</i>

<p>
    <span class=attribute>
        <b>Range</b>
        <span>
            {#if ["self", "touch"].includes(spell.range?.distance)}
                {sentenceCase(spell.range.distance)}
            {:else if spell.range?.distance}
                {spell.range.distance}ft.
            {/if}
        </span>
    </span>
    <span class=attribute>
        <b>Area</b>
        <span>
            {#each Object.keys(spell.range?.aoe || {}) as shape}
                {#if shape === "targets"}
                    {spell.range.aoe.targets}target{spell.range.aoe.targets > 1 ? "s" : ""}
                {/if}
                {#if ["radius", "cube", "cone"].includes(shape)}
                    {spell.range.aoe[shape]} ft. {shape}
                {/if}
                {#if ["line", "rectangle", "cylinder"].includes(shape)}
                    {spell.range.aoe[shape].wide}ft. x
                    {spell.range.aoe[shape].long}ft. {shape}
                {/if}
            {/each}
        </span>
    </span>
    <span class=attribute>
        <b>Time</b> 
        <span>
            {spell.time.amount}
            {sentenceCase(spell.time.type)}
        </span>
    </span>
    <span class=attribute>
        <b>Duration</b>
        <span>
            {{
                instantaneous: "Instantaneous",
                concentration: "Concentration",
                dispell: "Until dispelled"
            }[spell.duration.type]}
            {#if spell.duration.maximum}
                , up to
                {#each Object.keys(spell.duration.maximum) as unit}
                    {spell.duration.maximum[unit]} {unit.slice(0, -1)}{(spell.duration.maximum > 1 ? "s" : "")}
                {/each}
            {/if}
        </span>
    </span>
    <span class=attribute>
        <b>Components</b>
        <Chips
            value={spell.components.map(comp => componentLabels[comp] || comp)}
            readonly
        />
    </span>
    
</p>

<Text 
    value={spell.description}
    paragraph
/>

{#if spell.level in character.spellslots}
    <SlotsSlider
        label="**{`${sentenceCase(spell.level)} level`} spell slots**"
        bind:value={temp[spell.level]}
        total={character.spellslots[spell.level]}
        inverse
        round
    />
{/if}

{#if spell.upcast}
    <h3>Upcast</h3>
    <Text 
        value={spell.upcast}
        paragraph
    />
    <div class=pools-ctrl>
        {#each Object.entries(character.spellslots) as [level, slots]}
            {#if levelNames.indexOf(level) > levelNames.indexOf(spell.level)}
                <SlotsSlider 
                    label="**{`${sentenceCase(level)} level`} spellslots**"
                    bind:value={temp[level]}
                    total={slots}
                    inverse
                    round
                />
            {/if}
        {/each}
    </div>
{/if}

<DialogButton 
    action=OK 
    onclick={applyTemp}
    force
/>
<DialogButton 
    action=CANCEL
    onclick={resetTemp}
    force
/>

<style>
    .attribute {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: .5rem
    }
    .pools-ctrl {
        display: flex;
        flex-direction: column;
        gap: .5rem;
        margin-bottom: 1rem;
    }
</style>