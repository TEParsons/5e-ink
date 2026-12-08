<script>
    import { TextInput } from "@svelte/einkui/input";
    import { Select, Option } from "@svelte/einkui/select";
    import { Icon } from "@svelte/einkui/icon";
    import { Card } from "@svelte/einkui/card";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { DetailsButton } from "@svelte/einkui/details";
    import { Dialog, DialogButton } from "@svelte/einkui/dialog";
    import { Button } from "@svelte/einkui/button";
    import { getCharacter } from "$lib/character";
    import { sentenceCase } from "text-case";

    let character = $derived(getCharacter());

    // keep track of shown dialogs
    let show = $state({})
    // keep track of temp values from dialogs
    let temp = $state({
        organisations: {},
        allies: {},
        enemies: {}
    })

    let alignments = [
            ["lawful good", "A Lawful Good character feels a duty to do what society considers to be the right thing. They tend to follow rules while also having compassion and concern for their fellow beings. A Lawful Good character might be beholden to the laws of the land, but they may instead follow a strict moral code imparted to them by their organization."],
            ["neutral good", "A Neutral Good character does the best they can, working within the rules when they can but not feeling restricted by them. They still care about helping others, and will generally still find noble causes appealing and necessary."],
            ["chaotic good", "A Chaotic Good character lets their conscience be their guide, fighting injustice and protecting others with little regard for outside expectations. A Chaotic Good character might frequently and excitedly commit crimes to serve what they see as the greater good. Characters leading a rebellion against totalitarian or tyrannical leaders are usually considered Chaotic Good."],
            ["lawful neutral", "A Lawful Neutral character follows their laws or traditions without regard for inherent morality. For a Lawful Neutral creature, adherence to the rules is more important than the demands of those in need or the temptations of evil."],
            ["true neutral", "Neutral characters have no particular alignment towards good or evil, nor are they ruled by chaos or order. Neutral characters are pragmatic and will work towards whatever seems best at the time. Characters who serve as impartial observers tend to be Neutral. Similarly, characters whose main focus is on balance or preserving the natural order, with no specific emphasis on protecting anyone or pursuing selfish gain, are considered Neutral."],
            ["chaotic neutral", "A Chaotic Neutral character prizes their freedom above just about everything else. Their motivations are not cruel, but they're not particularly interested in kindness either. Characters who are Chaotic Neutral are often described as “moving where the wind takes them.” Rakish scoundrels, roving gamblers, and a few anti-heroes would fall under this banner."],
            ["lawful evil", "Lawful Evil characters empower themselves by using rules, laws, and binding contracts. Examples of Lawful Evil creatures are dictators who impose tyrannical laws or cult leaders who force restrictive tenets on their followers."],
            ["neutral evil", "Neutral Evil characters pursue their own desires and ambitions without caring at all for the harm it might cause others. They think nothing of putting a whole population of people in danger if it gets them the things they want, such as wealth or power."],
            ["chaotic evil", "Characters that are Chaotic Evil harm others without hesitation and may even go out of their way to do so. They might do this out of bloodlust, out of hatred, or just a general desire to watch the world burn. Characters who kill with reckless abandon or spite tend to be Chaotic Evil."]
        ]
    
    let subspecies = {
        dragonborn: [
            "black",
            "blue",
            "brass",
            "bronze",
            "copper",
            "gold",
            "green",
            "red",
            "silver",
            "white"
        ],
        dwarf: [
            "hill",
            "mountain"
        ],
        elf: [
            "drow",
            "high",
            "wood"
        ],
        goliath: [
            "cloud",
            "fire",
            "frost",
            "hill",
            "stone",
            "storm"
        ],
        human: [
            "standard",
            "variant"
        ],
        tiefling: [
            "abyssal",
            "cthonic",
            "infernal"
        ]      
    }

    $inspect(character.details)
</script>

{#snippet entriesArray(key)}
    {@const singular = key.endsWith("ies") ? key.slice(0, -3) + "y" : key.endsWith("s") ? key.slice(0, -1) : key}

    <Array
        flush
    >
        {#each Object.keys(character.details[key]) as name}
            <ArrayItem>
                <DetailsButton 
                    label={name}
                    title={name}
                    stretch
                    square
                    ghost
                >
                    <TextInput 
                        bind:value={character.details[key][name]}
                        lines=10
                    />
                    <DialogButton
                        label="Delete"
                        onclick={evt => delete character.details[key][name]}
                        confirmation
                    />
                </DetailsButton>
            </ArrayItem>
        {/each}
    </Array>

    <Button 
        icon=+
        label="New {singular}"
        onclick={evt => show[key] = true}
        ghost
    />

    <Dialog
        bind:shown={show[key]}
        onopen={evt => {
            delete temp[key].name
            delete temp[key].description
        }}
        title="Add new {singular}"
        comfy
    >
        <div
            style:display=flex
            style:flex-direction=column
            style:gap=.5rem
        >
            <TextInput 
                label=Name
                bind:value={temp[key].name}
            />
            <TextInput 
                label=Description
                bind:value={temp[key].description}
                lines=10
            />
        </div>
        {#snippet buttons()}
            <DialogButton 
                action=OK 
                onclick={evt => {
                    character.details[key][$state.snapshot(temp[key].name)] = $state.snapshot(temp[key].description)
                }}
                disabled={!temp[key].name}
            />
            <DialogButton action=CANCEL />
        {/snippet}
    </Dialog>
{/snippet}

<section id=header>
    <TextInput 
        bind:value={character.details.name}
        label=Name
    />
    <div id=avatar>
        <Icon 
            src={character.details.avatar}
            size=10rem
        />
        <TextInput 
            label=Avatar
            bind:value={character.details.avatar}
            stretch
        />
    </div>
    <!-- TODO: Class & levels -->
    <!-- TODO: Species -->
    <Select
        label=Alignment
        bind:selection={character.details.alignment}
    >
        {#each alignments as [alignment, description]}
            <Option 
                value={alignment}
                tooltip={description}
                label={sentenceCase(alignment)}
                stretch
            />
        {/each}
    </Select>
    <Select
        label=Pronouns
        bind:selection={character.details.pronouns}
    >
        {#each [
            "he/him",
            "she/her",
            "they/them",
            "it/its",
            "other"
        ] as pronouns}
            <Option 
                value={pronouns}
                label={pronouns}
                stretch
            />
        {/each}
    </Select>
</section>

<section>
    <h3>Backstory</h3>
    <TextInput 
        bind:value={character.details.background}
        lines=10
    />
</section>

<section id=personality>
    <h3>Personality</h3>
    <div class=cards>
        <Card
            header="**Traits**"
        >
            <TextInput
                bind:value={character.details.personality.traits} 
                lines=5
            />
        </Card>
        <Card
            header="**Ideals**"
        >
            <TextInput 
                bind:value={character.details.personality.ideals} 
                lines=5
            />
        </Card>
        <Card
            header="**Bonds**"
        >
            <TextInput 
                bind:value={character.details.personality.bonds} 
                lines=5
            />
        </Card>
        <Card
            header="**Flaws**"
        >
            <TextInput 
                bind:value={character.details.personality.flaws} 
                lines=5
            />
        </Card>
    </div>
</section>

<section id=organizations>
    <h3>Organisations</h3>
    {@render entriesArray("organisations")}
</section>

<section id=allies>
    <h3>Allies</h3>
    {@render entriesArray("allies")}
</section>

<section id=enemies>
    <h3>Enemies</h3>
    {@render entriesArray("enemies")}
</section>

<style>
    section#header {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    #avatar {
        display: flex;
        flex-direction: row;
        align-items: start;
        justify-content: stretch;
        gap: 1rem;
    }
    .cards {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: .5rem;
    }
</style>