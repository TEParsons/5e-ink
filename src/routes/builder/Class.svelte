<script>
    import { Card } from "@svelte/einkui/card";
    import { Button, RadioButton } from "@svelte/einkui/button";
    import { TextInput} from "@svelte/einkui/input";
    import { Dialog, DialogButton } from "@svelte/einkui/dialog";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { Advancement } from "$lib/ctrls";
    import { getCharacter } from "$lib/character";
    import { sentenceCase } from "text-case";

    let character = $derived(
        getCharacter()
    )

    const classes = {
        artificer: {
            "name": "artificer",
            "hitdie": 8,
            "spellcasting": "int"
        },
        barbarian: {
            "name": "barbarian",
            "hitdie": 12,
            "spellcasting": null
        },
        bard: {
            "name": "bard",
            "hitdie": 8,
            "spellcasting": "chr"
        },
        cleric: {
            "name": "cleric",
            "hitdie": 8,
            "spellcasting": "wis"
        },
        druid: {
            "name": "druid",
            "hitdie": 8,
            "spellcasting": "wis"
        },
        fighter: {
            "name": "fighter",
            "hitdie": 10,
            "spellcasting": null
        },
        monk: {
            "name": "monk",
            "hitdie": 8,
            "spellcasting": null
        },
        paladin: {
            "name": "paladin",
            "hitdie": 10,
            "spellcasting": "chr"
        },
        ranger: {
            "name": "ranger",
            "hitdie": 10,
            "spellcasting": "wis"
        },
        rogue: {
            "name": "rogue",
            "hitdie": 8,
            "spellcasting": null
        },
        sorcerer: {
            "name": "sorcerer",
            "hitdie": 6,
            "spellcasting": "chr"
        },
        warlock: {
            "name": "warlock",
            "hitdie": 8,
            "spellcasting": "chr"
        },
        wizard: {
            "name": "wizard",
            "hitdie": 6,
            "spellcasting": "int"
        }
    }
    // show dialogs
    let show = $state({
        newClass: false
    })
    // temporary variables within dialog
    let temp = $state({
        newClass: undefined
    })
</script>

<section id=general>
    <h3>Class</h3>
    Your character's class will impart an advancement for each level, including level 1 (base class features). To multiclass, just add multiple classes below, making sure your total level is correct.
    <div class=cards>
        <Card
            header="Total level"
            center
            comfy
        >
            <span style:font-size=1.5rem>
                {character.level}
            </span>
        </Card>
    </div>
</section>

<Array>
    {#each Object.entries(character.class) as [key, {name, hitdie, spellcasting}]}
        {@const nextLevel = Object.keys(character.class[key].levels).length + 1}
        <section id={key}>
            <ArrayItem
                comfy
            >
                <h4>{sentenceCase(name)}</h4>
                <div class=cards>
                    <Card
                        header="Hit die"
                        center
                        comfy
                    >
                        <span style:font-size=1.5rem>
                            d{hitdie}
                        </span>
                    </Card>
                    {#if spellcasting}
                        <Card
                            header="Spellcasting ability"
                            center
                            comfy
                        >
                            <span style:font-size=1.5rem>
                                {sentenceCase(spellcasting)}
                            </span>
                        </Card>
                    {/if}
                </div>
                <div class=levels>
                    {#each Object.keys(character.class[key].levels || {}) as lvl}
                        <Advancement 
                            title="Level {lvl}"
                            bind:advancement={character.class[key].levels[lvl]}
                        />
                    {/each}
                </div>
                {#if "subtype" in character.class[key]}
                    <div class=subclass>
                        <h4>Subclass</h4>
                        <TextInput 
                            placeholder="Subclass name"
                            bind:value={character.class[key].subtype.name}
                        />
                        {#each Object.entries(character.class[key].subtype.advancements || []) as [i, advancement]}
                            <Advancement 
                                bind:advancement={character.class[key].subtype.advancements[i]}
                            >
                                {#snippet title()}
                                    <TextInput 
                                        label="Name"
                                        bind:value={advancement.name}
                                    />
                                {/snippet}
                            </Advancement>
                        {/each}
                    </div>
                {/if}
                <div class=ctrls>
                    <Button 
                        label="+ Add level"
                        onclick={evt => character.class[key].levels[nextLevel] = {}}
                    />
                    {#if !("subtype" in character.class[key])}
                        <Button 
                            label="+ Add subclass"
                            onclick={evt => character.class[key].subtype = {}}
                        />
                    {/if}
                    <div class=gap></div>
                    <Button 
                        label="Remove class"
                        onclick={evt => delete character.class[key]}
                    />
                </div>
            </ArrayItem>
        </section>
    {/each}
</Array>

<div class=ctrls>
    <Button 
        label="+ Add class"
        onclick={evt => show.newClass = true}
        disabled={Object.keys(classes).every(key => key in character.class)}
    />
</div>

<Dialog
    title="Add new class"
    bind:shown={show.newClass}
    onopen={evt => temp.newClass = undefined}
>
    <Array
        ghost
    >
        {#each Object.entries(classes).filter((cls, _) => !(cls in character.class)) as [cls, {name}]}
            <ArrayItem>
                <RadioButton 
                    bind:selection={temp.newClass}
                    value={cls}
                    label={sentenceCase(name)}
                    stretch
                    comfy
                    center
                />
            </ArrayItem>
        {/each}
    </Array>
    {#snippet buttons()}
        <DialogButton 
            action=OK 
            onclick={evt => {
                // get template (sans levels)
                let {levels, ...template} = classes[temp.newClass]
                // add blank array for levels
                template.levels = {}
                // apply it
                character.class[temp.newClass] = template
            }}
        />
        <DialogButton action=CANCEL />
    {/snippet}
</Dialog>

<style>
    .cards {
        display: flex;
        flex-wrap: wrap;
        text-align: center;
        justify-content: center;
        gap: 1rem;
        margin: 1rem;
        }

    .cards > :global(*) {
        box-sizing: border-box;
        flex: 0 0 calc(100% / 3);
        padding: 0.5rem;
    }
    .levels,
    .subclass {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin: 1rem;
    }
    .ctrls {
        display: flex;
        flex-direction: row;
        gap: .5rem;
        margin: .5rem;
    }
    .gap {
        flex-grow: 1;
    }
</style>