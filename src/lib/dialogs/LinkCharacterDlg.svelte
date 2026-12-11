<script>
    import { Dialog, DialogButton } from "@svelte/einkui/dialog";
    import { Select, Option } from "@svelte/einkui/select";
    import { TextInput } from "@svelte/einkui/input";
    import { Card } from "@svelte/einkui/card";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { Character, linkedCharacters } from "$lib/character";
    import { ValueScope } from "ajv/dist/compile/codegen";
    import { untrack } from "svelte";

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
    // value of controls
    let value = $state({
        url: "",
        github: {
            username: "",
            repo: "",
            branch: "",
            file: "",
            pages: true
        },
        file: {
            files: undefined,
            content: undefined
        },
        string: undefined
    })
    // load any files asynchronously
    $effect(() => {
        for (let file of value.file.files || []) {
            file.text().then(
                content => value.file.content = content
            )
            // only load the first file
            break
        }
    })
    // final computed location for the character information
    let computed = $derived.by(() => {
        // url control is already good to go
        if (mode === "url") {
            return value.url
        }
        // github needs constructing
        if (mode === "github") {
            if (value.github.pages) {
                return `https://${value.github.username}.github.io/${value.github.repo}/${value.github.file}`
            } else {
                return `https://raw.githubusercontent.com/${value.github.username}/${value.github.repo}/refs/heads/${value.github.branch}/${value.github.file}`
            }
            
        }
        // file needs to be loaded
        if (mode === "file") {
            return value.file.content
        }
        // string needs absolutely nothing
        if (mode === "string") {
            return value.string
        }
    })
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
            <Option 
                label="JSON file"
                value="file"
                stretch
                comfy
            />
            <Option
                label="JSON string"
                value="string"
                stretch
                comfy
            />
            {#snippet extra(currentMode)}
                {#if currentMode === "url"}
                    <p>Specify a web URL below to load your character from it.</p>
                    <p>They will be loaded from the URL each time you open 5e-Ink, meaning if you make changes to the hosted file they will automatically be applied here after a refresh.</p>
                {/if}
                {#if currentMode === "github"}
                    <p>Load your character from a GitHub file (either in the repo, or hosted on GitHub Pages) by specifying your username, the repository, and the file path within it.</p>
                {/if}
                {#if currentMode === "file"}
                    <p>Load a JSON file with a character in it, if you've made a character using the 5e-Ink Builder then you can use the "Download character" button to get it as a JSON file.</p>
                {/if}
                {#if currentMode === "string"}
                    <p>Write / paste a JSON string to load a character from it. You'll need to get the syntax and structure exactly right, so this isn't for the faint of heart!</p>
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
                bind:value={value.url}
                label="Link to your character"
                placeholder="https://mywebsite.com/my-character.json"
                stretch
            />
        {/if}
        {#if mode === "github"}
            <TextInput 
                label="GitHub username"
                bind:value={value.github.username}
                placeholder="TEParsons"
                stretch
            />
            <TextInput 
                label="GitHub repository"
                bind:value={value.github.repo}
                placeholder="5e-ink-characters"
                stretch
            />
            <TextInput 
                label="Path to JSON file"
                bind:value={value.github.file}
                placeholder="{id || "my-character"}.json"
                stretch
            />
            <Checkbox 
                label="Hosted on GitHub Pages?"
                bind:checked={value.github.pages}
            />
            {#if !value.github.pages}
                <TextInput 
                    label="Branch"
                    bind:value={value.github.branch}
                    placeholder="main"
                    stretch
                />
            {/if}
            <a 
                href={computed}
                class=github-url
                class:disabled={!value.github.username || !value.github.repo || !value.github.file}
            >
                {#if value.github.pages}
                    https://{value.github.username || "<...>"}.github.io/{value.github.repo || "<...>"}/{value.github.file || "<...>"}
                {:else}
                    https://raw.githubusercontent.com/{value.github.username || "<...>"}/{value.github.repo || "<...>"}/refs/heads/{value.github.branch || "<...>"}/{value.github.file || "<...>"}
                {/if}
            </a>
        {/if}
        {#if mode === "file"}
            <input 
                type=file 
                bind:files={value.file.files}
            />
        {/if}
        {#if mode === "string"}
            <TextInput 
                label="JSON string"
                bind:value={value.string}
                lines=20
                stretch
            />
        {/if}
    </div>

    {#snippet buttons()}
        <DialogButton 
            action=OK 
            onclick={evt => linkedCharacters[id] = $state.snapshot(computed)}
            disabled={!mode || !id || !computed}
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

    .github-url {
        color: var(--einkui-color-overlay);
    }
    .github-url.disabled {
        pointer-events: none;
        cursor: default;
        color: var(--einkui-color-crust);
    }
</style>

