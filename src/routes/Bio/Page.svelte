<script>
    import { getContext } from "svelte";
    import { TextCtrl, MarkdownCtrl, DictionaryCtrl, EditToggle } from "$lib/ui/ctrls";
    import SpeciesCtrl from "./Species.svelte";
    import AlignmentCtrl from "./Alignment.svelte";
    import PronounsCtrl from "./Pronouns.svelte";
    import LevelsCtrl from "../Levels/LevelsCtrl.svelte";
    import { Icon } from "@svelte/einkui/icon";
    import { Card } from "@svelte/einkui/card";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { DetailsButton } from "@svelte/einkui/details";

    let stats = getContext("stats")
    let edit = $state.raw(false)
</script>

<div class=page>
    <div class=header>
        <Icon 
            src={stats.details.avatar}
            size=10rem
        />
        <div class=header-text>
            <div>
                <h1>
                    <TextCtrl
                        bind:value={stats.details.name}
                        edit={edit}
                    />
                </h1>
                <LevelsCtrl 
                    edit={edit}
                />
            </div>
            <div class=demographics>
                <span class=label>Species</span>
                <SpeciesCtrl 
                    edit={edit}
                />
                <span class=label>Alignment</span>
                <AlignmentCtrl 
                    edit={edit}
                />
                <span class=label>Pronouns</span>
                <PronounsCtrl 
                    edit={edit}
                />
            </div>
        </div>
    </div>
    <div>
        <h3>Backstory</h3>
        <MarkdownCtrl 
            bind:value={stats.details.backstory} 
            edit={edit}
        />
        
        <h3>Personality</h3>
        <div class=cards>
            <Card>
                {#snippet header()}
                    <b>Traits</b>
                {/snippet}
                <MarkdownCtrl 
                    bind:value={stats.details.personality.traits} 
                    edit={edit}
                />
            </Card>
            <Card>
                {#snippet header()}
                    <b>Ideals</b>
                {/snippet}
                <MarkdownCtrl 
                    bind:value={stats.details.personality.ideals} 
                    edit={edit}
                />
            </Card>
            <Card>
                {#snippet header()}
                    <b>Bonds</b>
                {/snippet}
                <MarkdownCtrl 
                    bind:value={stats.details.personality.bonds} 
                    edit={edit}
                />
            </Card>
            <Card>
                {#snippet header()}
                    <b>Flaws</b>
                {/snippet}
                <MarkdownCtrl 
                    bind:value={stats.details.personality.flaws} 
                    edit={edit}
                />
            </Card>
        </div>

        <Array
            label="### Organisations"
            flush
        >
            {#each Object.entries(stats.details.organisations) as [name, details]}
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

        <Array
            label="### Allies"
            flush
        >
            {#each Object.entries(stats.details.allies) as [name, details]}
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

        <Array
            label="### Enemies"
            flush
        >
            {#each Object.entries(stats.details.enemies) as [name, details]}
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
    </div>
</div>

<style>
    .page {
        margin: auto;
        max-width: 20cm;
        padding: 1rem;
    }
    .header {
        display: flex;
        flex-direction: row;
        gap: .5rem 1rem;
        align-content: start;
    }
    .header-text {
        display: flex;
        flex-direction: column;
        flex-grow: 1;
    }

    .header h1 {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        gap: .5rem;
        margin: 0;
    }
    .demographics {
        display: grid;
        grid-template-columns: [labels] min-content [ctrls] 1fr;
        gap: 0 1rem;
        margin-top: .5rem;
        padding-top: .5rem;
        border-top: 1px solid var(--mantle);
    }
    .demographics .label {
        font-style: italic;
        grid-column-start: labels;
    }
    .cards {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: .5rem;
    }

    h3 {
        margin-top: 1rem;
        margin-bottom: 0.5rem;
    }
</style>