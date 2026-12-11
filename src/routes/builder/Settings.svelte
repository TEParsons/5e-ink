<script>
    import { Dialog, DialogButton } from "@svelte/einkui/dialog";
    import { TextInput } from "@svelte/einkui/input";
    import { Button } from "@svelte/einkui/button";
    import { Icon } from "@svelte/einkui/icon";
    import { Select, Option } from "@svelte/einkui/select";
    import { Tooltip } from "@svelte/einkui/tooltip";
    import LinkCharacterDlg from "$lib/dialogs/LinkCharacterDlg.svelte";
    import { getProfiles, setCharacter, getCharacter } from "$lib/character";

    let character = $derived(getCharacter())
    let profiles = $derived(getProfiles())
    // generate a unique ID for new character
    const NEW_CHARACTER = crypto.randomUUID()
    // controls show/hide behaviour
    let show = $state({
        newCharacterDlg: false
    })
    // operate on temporary state while within dialogs
    let temp = $state({
        id: ""
    })

    /**
     * Download character to a JSON file
    */
    function download() {
        // get character as JSON
        let content = character.getJSON(true)
        // blobbify content
        let blob = new Blob([content], { type: "application/json" });
        let url = URL.createObjectURL(blob);
        // create temporary a element (this is dumb)
        let a = document.createElement('a');
        document.body.appendChild(a);
        // assign blob and filename
        a.href = url;
        a.download = `${character.id}.json`;
        // click the a element (again, very dumb)
        a.click();
        // remove the a element (i can't believe this is genuinely how this works)
        document.body.removeChild(a);
        // clear the blob
        URL.revokeObjectURL(url);
    }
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
            () => character?.id, 
            (value) => {
                if (value === NEW_CHARACTER) {
                    show.newCharacterDlg = true
                } else {
                    setCharacter(value)
                }
            }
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
        <Option 
                value={NEW_CHARACTER}
                label="New character"
                large
                comfy
                stretch
            >
                {#snippet icon()}
                    <Icon 
                        src=+
                        round
                    />
                {/snippet}
            </Option>
    </Select>
    <Dialog
        shown={show.newCharacterDlg}
        onopen={evt => temp.id = ""}
        comfy
    >
        <TextInput 
            bind:value={temp.id}
            label="Unique ID for your character"
            placeholder="my-character"
            stretch
        />
        {#snippet buttons()}
            <DialogButton 
                action=OK 
                onclick={evt => {
                    // create new character with ID
                    setCharacter($state.snapshot(temp.id))
                    // save character as JSON
                    character.saveJSON()
                }}
            />
        {/snippet}
    </Dialog>
</section>

<section id=character-controls>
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
    {#if character}
        <Button
            label="Cache character"
            tooltip="Save this character to your browser cache. This will work seamlessly with 5e-Ink on this device, but to use it on other devices you'll need to use Export Character instead."
            onclick={evt => character.saveJSON()}
            confirmation
            comfy
            stretch
            center
        />
        <Button 
            label="Download character"
            tooltip="Download this character as a JSON file. This allows you to upload them to a hosting service (such as GitHub) and link to them from 5e-Ink on any device!"
            onclick={download}
            confirmation
            comfy
            stretch
            center
        />
        
    {/if}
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