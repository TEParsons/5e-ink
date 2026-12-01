<script>
    import { MarkdownCtrl } from "$lib/ui/ctrls";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { sentenceCase } from "text-case";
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

</script>

<div class=spell-view>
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
            <b>Components</b> {spell.components.join(", ")}
        </span>
    </p>

    <MarkdownCtrl 
        value={spell.description}
    />

    {#if spell.level in character.spellslots}
        <SlotsSlider
            label="**{`${sentenceCase(spell.level)} level`} spell slots**"
            bind:value={character.current.spellslots[spell.level]}
            total={character.spellslots[spell.level]}
            inverse
            round
        />
    {/if}

    

    {#if spell.upcast}
        <h3>Upcast</h3>
        <MarkdownCtrl 
            value={spell.upcast}
        />
        <div class=pools-ctrl>
            {#each Object.entries(character.spellslots) as [level, slots]}
                {#if levelNames.indexOf(level) > levelNames.indexOf(spell.level)}
                    <SlotsSlider 
                        label="**{`${sentenceCase(level)} level`} spellslots**"
                        bind:value={character.current.spellslots[level]}
                        total={slots}
                        inverse
                        round
                    />
                {/if}
            {/each}
        </div>
    {/if}
</div>

<style>
    .attribute {
        display: flex;
        flex-direction: row;
        gap: .5rem
    }
    .pools-ctrl {
        display: flex;
        flex-direction: column;
        gap: .5rem;
        margin-bottom: 1rem;
    }
</style>