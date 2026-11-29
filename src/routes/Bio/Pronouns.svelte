<script>
    import { Select, Option } from "@svelte/einkui/select";
    import { getContext } from "svelte";

    let stats = getContext("stats");
    let edit = getContext("edit");

    let options = [
        "they/them",
        "she/her",
        "he/him",
        "it/its"
    ]

    let other = $state.raw("");

    $effect(() => {
        if (!options.includes(stats.details.pronouns)) {
            // when other is selected and changes, update pronouns
            stats.details.pronouns = other
        }
    })
</script>

{#if edit}
    <Select
        bind:selection={stats.details.pronouns}
    >
        {#each options as value}
            <Option
                value={value}
                label={value}
            />
        {/each}
        <Option 
            value=other
            label=other
        />
        {#if stats.details.pronouns === "other"}
            <input type=text class=other bind:value={other} />
        {/if}
    </Select>
{:else}
    {stats.details.pronouns}
{/if}