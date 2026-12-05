<script>
    import { Text } from "@svelte/einkui/text";
    import { Icon } from "@svelte/einkui/icon";
    import { Card } from "@svelte/einkui/card";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { DetailsButton } from "@svelte/einkui/details";
    import { getCharacter } from "$lib/character";
    import { sentenceCase } from "text-case"

    let character = $derived(getCharacter())
</script>

<section id=header>
    <div id=avatar>
        <Icon 
            src={character.details.avatar}
            size=10rem
        />
    </div>
    <h1 id=name>
        {character.details.name}
    </h1>
    <div id=class>
        {#each Object.entries(character.class) as [cls, {levels, subtype}]}
            <span>
                Level {Object.keys(levels).length} {cls} 
                {#if subtype}
                    ({sentenceCase(subtype.name)})
                {/if}
            </span>
        {/each}
    </div>
    <div id=demographics class=keyvalue>
        <i>Species</i> {sentenceCase(character.species.name)}
        <i>Alignment</i> {sentenceCase(character.details.alignment)}
        <i>Pronouns</i> {sentenceCase(character.details.pronouns)}
    </div>
</section>

<section id=backstory>
    <h3>Backstory</h3>
    <Text 
        value={character.details.backstory} 
        paragraph
    />
</section>

<section id=personality>
    <h3>Personality</h3>
    <div class=cards>
        <Card>
            {#snippet header()}
                <b>Traits</b>
            {/snippet}
            <Text 
                value={character.details.personality.traits} 
                paragraph
            />
        </Card>
        <Card>
            {#snippet header()}
                <b>Ideals</b>
            {/snippet}
            <Text 
                value={character.details.personality.ideals} 
                paragraph
            />
        </Card>
        <Card>
            {#snippet header()}
                <b>Bonds</b>
            {/snippet}
            <Text 
                value={character.details.personality.bonds} 
                paragraph
            />
        </Card>
        <Card>
            {#snippet header()}
                <b>Flaws</b>
            {/snippet}
            <Text 
                value={character.details.personality.flaws} 
                paragraph
            />
        </Card>
    </div>
</section>

<section id=organisations>
    <h3>Organisations</h3>
    <Array
        flush
    >
        {#each Object.entries(character.details.organisations) as [name, details]}
            <ArrayItem>
                <DetailsButton 
                    label={name}
                    title={name}
                    stretch
                    square
                    ghost
                >
                    {details}
                </DetailsButton>
            </ArrayItem>
        {/each}
    </Array>
</section>

<section id=allies>
    <h3>Allies</h3>
    <Array
        flush
    >
        {#each Object.entries(character.details.allies) as [name, details]}
            <ArrayItem>
                <DetailsButton 
                    label={name}
                    title={name}
                    stretch
                    square
                    ghost
                >
                    {details}
                </DetailsButton>
            </ArrayItem>
        {/each}
    </Array>
</section>

<section id=enemies>
    <h3>Enemies</h3>
    <Array
        flush
    >
        {#each Object.entries(character.details.enemies) as [name, details]}
            <ArrayItem>
                <DetailsButton 
                    label={name}
                    title={name}
                    stretch
                    square
                    ghost
                >
                    {details}
                </DetailsButton>
            </ArrayItem>
        {/each}
    </Array>
</section>

<style>
    section#header {
        display: grid;
        grid-template-columns: min-content 1fr;
        gap: .5rem 1rem;
        justify-content: start;
        align-content: start;
    }
    #name {
        margin-top: 0;
        margin-bottom: -.5rem;
    }
    #avatar {
        grid-row-start: 1;
        grid-row-end: span 4;
    }
    #demographics {
        padding-top: .5rem;
        border-top: 1px solid var(--einkui-color-mantle);
    }
    #demographics i {
        margin-right: 1rem;
    }
    .keyvalue {
        display: grid;
        grid-template-columns: min-content 1fr;
    }
    .cards {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: .5rem;
    }
</style>