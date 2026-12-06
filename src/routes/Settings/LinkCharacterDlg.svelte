<script>
    import { Dialog, DialogButton } from "@svelte/einkui/dialog";
    import { Select, Option } from "@svelte/einkui/select";
    import { TextInput } from "@svelte/einkui/input";
    import { Card } from "@svelte/einkui/card";
    import { linkedCharacters } from "$lib/character";

    let {
        shown=$bindable()
    } = $props()

    // one of:
    // url - Link to a JSON file hosted online somewhere
    // github - Use a GitHub username, repo and filepath to construct a GitHub pages link
    // file - Upload and cache a file from disk
    let mode = $state.raw()
    // unique id chosen for the character
    let id = $state.raw()
    // value pointing to the character
    let value = $state.raw("")
</script>

<Dialog
    bind:shown={shown}
    comfy
>
    <div class=container>
        <Select
            title="Method for adding character"
            bind:selection={mode}
        >
            <Option 
                label="Choose a method for adding your character"
                stretch
                comfy
                placeholder
            />
            <Option 
                label="Web URL"
                value="url"
                stretch
                comfy
            />
            <Option 
                label="GitHub file"
                value="github"
                stretch
                comfy
            />
            {#snippet extra(currentMode)}
                {#if currentMode === "url"}
                    <p>Specify a web URL below to load your character from it.</p>
                    <p>They will be loaded from the URL each time you open 5e-Ink, meaning if you make changes to the hosted file they will automatically be applied here after a refresh.</p>
                {/if}
            {/snippet}
        </Select>
        {#if mode}
            <TextInput 
                bind:value={id}
                label="Unique ID for your character"
                placeholder="my-character"
                stretch
            />
        {/if}
        {#if mode === "url"}
            <TextInput 
                bind:value={value}
                label="Link to your character"
                placeholder="https://mywebsite.com/my-character.json"
                stretch
            />
        {/if}
    </div>

    {#snippet buttons()}
        <DialogButton 
            action=OK 
            onclick={evt => linkedCharacters[id] = $state.snapshot(value)}
            disabled={!mode || !id || !value}
        />
        <DialogButton action=CANCEL />
    {/snippet}
</Dialog>

<style>
    .container {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
</style>

