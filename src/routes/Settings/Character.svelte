<script>
    import { Filesystem, Directory } from "@capacitor/filesystem";
    import { Icon } from "@svelte/einkui/icon";
    import { Select, Option } from "@svelte/einkui/select";
    import { characters, current } from "$lib/characters";

    $effect(() => {
        if (current.index) {
            Object.assign(current.stats, characters[current.index])
        }
    })
</script>

<Select 
    bind:selection={current.index}
    title="Characters"
>
    <Option
        label="**Select character**"
        placeholder
        large
        comfy
        stretch
    >
    </Option>
    {#await Filesystem.readdir({
        directory: Directory.Documents
    })}
        Loading characters...
    {:then characters}
        {#each Object.entries(characters).filter(
            ([i, file]) => file.endsWith(".json")
        ).map(
            ([i, file]) => [i, file, import(file)] /* @vite-ignore */
        ) as [i, file, profile]}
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
                    />
                {/snippet}
            </Option>
        {/each}
    {:catch err}
        <!-- this will always be shown if not on mobile -->
        {#each Object.entries(characters) as [i, profile]}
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
    {/await}
</Select>