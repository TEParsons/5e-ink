<script>
    import { Card } from "@svelte/einkui/card";
    import { Stepper } from "@svelte/einkui/stepper"
    import { sentenceCase } from "text-case";
    import { getCharacter } from "$lib/character";
    import { polarity } from "$lib/utils";
    import { AdvancementCtrl } from "$lib/ctrls/advancement";

    let character = $derived(
        getCharacter()
    )
</script>

<section id=ability-scores>
    <h3>Ability scores</h3>
    <p>These are your scores <i>before</i> taking into account any additions by your class, species, background, level, etc.</p>
    <div class=cards>
        {#each Object.entries(character.abilities) as [key, {score, modifier}]}
            <Card
                header={sentenceCase(key)}
                center
                comfy
            >
                <Stepper 
                    large
                    bind:value={character.scores[key]}
                />
                <span style:font-size=1.2em>
                    {polarity(modifier)}
                </span>
                {#if score !== character.scores[key]}
                    <span style:color=var(--einkui-color-mantle)>
                        Calculated: {score}
                    </span>
                {/if}
            </Card>
        {/each}
    </div>
</section>

<section id=background>
    <h3>Background</h3>
    <p>Add any advancements bestowed by your character's background.</p>
    <AdvancementCtrl 
        bind:advancement={character.background}
    />
</section>

<section id=custom>
    <h3>Custom</h3>
    <p>Add any custom advancement not covered by your species, class or background here</p>
    <AdvancementCtrl 
        bind:advancement={character.custom}
    />
</section>

<style>
    .cards {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
    }
    .cards > :global(*) {
        flex: 1 1 calc((100% - 2rem) / 3);
        min-width: min(15rem, 100%);
        box-sizing: border-box;
    }
</style>