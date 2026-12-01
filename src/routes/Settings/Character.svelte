<script>
    import { Filesystem, Directory } from "@capacitor/filesystem";
    import { Icon } from "@svelte/einkui/icon";
    import { Select, Option } from "@svelte/einkui/select";
    import { characters, current } from "$lib/characters";
    import { presets, setCharacter, getCharacter } from "$lib/character";

    $effect(() => {
        let character = getCharacter()
        if (character) {
            Object.assign(current.stats, {
                details: character.details,
                scores: character.abilities,
                class: character.class,
                species: character.species,
                background: character.background,
                current: character.current,
                inventory: character.inventory,
            })
        }
    })
</script>

<Select 
    bind:selection={
        () => getCharacter()?.id, 
        setCharacter
    }
    title="Characters"
>
    <Option
        label="**Select character**"
        placeholder
        large
        comfy
        stretch
    />
    {#each Object.entries(presets) as [i, profile]}
        <Option 
            value={i}
            label={profile.details.name}
            large
            comfy
            stretch
        >
            {#snippet icon()}
                <Icon 
                    src={profile.details.avatar}
                    size=4em
                    round
                />
            {/snippet}
        </Option>
    {/each}
</Select>
