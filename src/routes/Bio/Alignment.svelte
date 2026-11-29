<script>
    import { Select, Option } from "@svelte/einkui/select";
    import { getContext } from "svelte";

    let stats = getContext("stats");
    let edit = getContext("edit");

    let options = [
        "lawful good",
        "lawful neutral",
        "lawful evil",
        "neutral good",
        "true neutral",
        "neutral evil",
        "chaotic good",
        "chaotic neutral",
        "chaotic evil"
    ]
</script>

{#if edit}
    <Select
        bind:selection={stats.details.alignment}
    >
        {#each options as value}
            <Option
                value={value}
                label={value}
            />
        {/each}
    </Select>
{:else}
    {stats.details.alignment}
{/if}