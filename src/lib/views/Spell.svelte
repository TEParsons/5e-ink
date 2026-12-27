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
            {#if ["self", "touch"].includes(spell.distance)}
                {sentenceCase(spell.distance)}
            {:else if spell.distance}
                {spell.distance}ft.
            {/if}
        </span>
    </span>
    <span class=attribute>
        <b>Area of effect</b>
        <span>
            {#if spell.aoe.type === "targets"}
                {spell.aoe.size} target{spell.aoe.size > 1 ? "s" : ""}
            {:else if ["radius", "cube", "cone"].includes(spell.aoe.type)}
                {spell.aoe.size} ft. {spell.aoe.type}
            {:else if ["line", "rectangle"].includes(spell.aoe.type)}
                {spell.aoe.size.wide}ft. x {spell.aoe.size.long}ft. {spell.aoe.type}
            {:else if ["cylinder"].includes(spell.aoe.type)}
                {spell.aoe.size.long}ft. tall {spell.aoe.type} ({spell.aoe.size.wide}ft. radius)
            {/if}
        </span>
    </span>
    <span class=attribute>
        <b>Time</b> 
        <span>
            {#if spell.time.type === "time"}
                {#each Object.entries(spell.time.amount) as [unit, value]}
                    {value} {(value > 1 ? unit : unit.slice(0, -1))}
                {/each}
            {:else}
                {spell.time.amount}
                {sentenceCase(spell.time.type)}
            {/if}
            {#if spell.time.ritual}
                (
                {#each Object.entries(spell.time.ritual) as [unit, value]}
                    {value} {(value > 1 ? unit : unit.slice(0, -1))}
                {/each}
                as ritual)
            {/if}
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
                {#each Object.entries(spell.duration.maximum) as [unit, value]}
                    {value} {(value > 1 ? unit : unit.slice(0, -1))}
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