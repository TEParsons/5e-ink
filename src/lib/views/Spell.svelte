<script>
    import { getContext } from "svelte";
    import SpellSchema from "$lib/schemas/spell.schema.json";
    import { TextCtrl, MarkdownCtrl, EditToggle } from "$lib/ui/ctrls";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { Select, Option } from "@svelte/einkui/select";
    import { getTotalSlots, sentenceCase } from "$lib/utils"

    let {
        spell=$bindable()
    } = $props();

    let allLevels = [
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

    let stats = getContext("stats");
    let edit = $state.raw(false);

</script>

<div class=spell-view>
    <i class=subtitle>
        {#if edit}
            <Select
                label="Spell school"
                bind:selection={spell.school}
            >
                {#each SpellSchema.properties.school.enum as opt}
                    <Option
                        value={opt}
                        label={opt}
                    />
                {/each}
            </Select>
        {:else}
            {sentenceCase(spell.school)}
        {/if}
        {#if spell.level === "cantrip"}
            cantrip
        {:else}
            spell (
            {#if edit}
                <Select
                    label="Spell level"
                    bind:selection={spell.level}
                >
                    {#each SpellSchema.properties.level.enum as opt}
                        <Option
                            value={opt}
                            label={opt}
                        />
                    {/each}
                </Select>
            {:else}
                {sentenceCase(spell.level)}
            {/if}
            level)
        {/if}
    </i>

    <div class=attribute>
        <b>Range</b>
        <span>
            {#if ["self", "touch"].includes(spell.range?.distance)}
                {sentenceCase(spell.range.distance)}
            {:else if spell.range?.distance}
                {spell.range.distance}ft.
            {/if}
        </span>
    </div>
    <div class=attribute>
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
    </div>
    <div class=attribute>
        <b>Time</b> 
        <span>
            {spell.time.amount}
            {sentenceCase(spell.time.type)}
        </span>
    </div>
    <div class=attribute>
        <b>Duration</b>
        <span>
            {#if edit}
                <Select
                    bind:selection={spell.duration.type}
                >
                    <Option
                        value=instantaneous
                        label="Instantaneous"
                    />
                    <Option
                        value=concentration
                        label="Concentration"
                    />
                    <Option
                        value=dispell
                        label="Until dispelled"
                    />
                </Select>
            {:else}
                {{
                    instantaneous: "Instantaneous",
                    concentration: "Concentration",
                    dispell: "Until dispelled"
                }[spell.duration.type]}
            {/if}
            {#if spell.duration.maximum}
                , up to
                {#each Object.keys(spell.duration.maximum) as unit}
                    {spell.duration.maximum[unit]} {unit.slice(0, -1)}{(spell.duration.maximum > 1 ? "s" : "")}
                {/each}
            {/if}
        </span>
    </div>
    <div class=attribute>
        <b>Components</b> {spell.components.join(", ")}
    </div>

    <MarkdownCtrl 
        bind:value={spell.description}
        edit={edit}
    />

    {#if stats.current.spellslots[spell.level] !== undefined}
        <SlotsSlider
            label="**{`${sentenceCase(spell.level)} level`} spell slots**"
            bind:value={stats.current.spellslots[spell.level]}
            total={getTotalSlots(stats, spell.level)}
            inverse
            round
        />
    {/if}

    

    {#if spell.upcast || edit}
        <h3>Upcast</h3>
        <MarkdownCtrl 
            bind:value={spell.upcast}
            edit={edit}
        />
        <div class=pools-ctrl>
            {#each allLevels.slice(
                allLevels.indexOf(spell.level) + 1
            ) as upcastLevel}
                {#if getTotalSlots(stats, upcastLevel)}
                    <div class=pool-ctrl>
                        <SlotsSlider 
                            label="**{`${sentenceCase(upcastLevel)} level`} spellslots**"
                            bind:value={stats.current.spellslots[upcastLevel]}
                            total={getTotalSlots(stats, upcastLevel)}
                            inverse
                            round
                        />
                    </div>
                {/if}
            {/each}
        </div>
    {/if}
</div>

<style>
    h1 {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        gap: .5rem;
        margin: 0;
    }
    .subtitle {
        display: block;
        margin-top: 0;
        margin-block-end: 1rem;
    }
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
    .pool-ctrl {
        display: flex;
        flex-direction: row;
        gap: .5rem;
    }
</style>