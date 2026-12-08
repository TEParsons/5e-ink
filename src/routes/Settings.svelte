<script>
    import { Button } from "@svelte/einkui/button";
    import { Icon } from "@svelte/einkui/icon";
    import { Select, Option } from "@svelte/einkui/select";
    import { Tooltip } from "@svelte/einkui/tooltip";
    import LinkCharacterDlg from "$lib/dialogs/LinkCharacterDlg.svelte";
    import { getProfiles, setCharacter, getCharacter } from "$lib/character";

    let character = $derived(getCharacter())
    let profiles = $derived(getProfiles())

    let show = $state({
        linkCharacterDlg: false
    })
</script>

<section id=logo>
    <Icon 
        src="assets/logo.svg#root"
        size=12rem
        color="var(--einkui-color-text-on-base)"
    />
</section>

<section id=character>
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
        {#each Object.entries(profiles) as [i, profile]}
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
</section>

<section id=character-controls>
    {#if character}
        <Button
            label="Reset character"
            tooltip="Reload your character from file, clearing any local data on dynamic attributes (health, spellslots, currency, etc.)"
            onclick={evt => character.reset()}
            confirmation
            comfy
            stretch
            center
        />
    {/if}
    <Button
        label="Load character"
        tooltip="Load a new character, adding it to the list of available characters."
        onclick={evt => show.linkCharacterDlg = true}
        comfy
        stretch
        center
    />
    <LinkCharacterDlg 
        bind:shown={show.linkCharacterDlg}
    />
</section>

<style>
    #logo,
    #character {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: .5rem;
    }
    #character-controls {
        display: flex;
        flex-direction: column;
        gap: .5rem;
        padding: 1rem .5rem;
    }
</style>