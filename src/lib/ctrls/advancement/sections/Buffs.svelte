<script>
    import { Select, Option } from "@svelte/einkui/select";
    import { Button } from "@svelte/einkui/button";
    import { NumberInput } from "@svelte/einkui/input";
    import BuffCtrl from "./BuffCtrl.svelte";
    import { sentenceCase } from "text-case";

    let {
        buffs=$bindable()
    } = $props()
</script>


<h4>Buffs</h4>
<BuffCtrl 
    bind:buff={buffs.maxhealth}
    label="Max health"
    actions={["add", "perlevel", "set"]}
    showLabel
/>
{#if buffs.movement}
    {#each [
        "walk",
        "burrow",
        "climb",
        "fly",
        "hover",
        "swim"
    ] as movementType}
        <BuffCtrl 
            bind:buff={buffs.movement[movementType]}
            label="{sentenceCase(movementType)} speed"
            actions={["add", "perlevel", "sub", "set"]}
            showLabel
        />
    {/each}
{:else}
    <Button 
        onclick={evt => buffs.movement = {}}
        label="+ Buff movement"
        small
    />
{/if}
{#if buffs.scores}
    {#each [
        "str",
        "con",
        "dex",
        "int",
        "wis",
        "chr"
    ] as score}
        <BuffCtrl 
            bind:buff={buffs.scores[score]}
            label={sentenceCase(score)}
            actions={["add", "sub", "set"]}
            showLabel
        />
    {/each}
{:else}
    <Button 
        onclick={evt => buffs.scores = {}}
        label="+ Buff ability scores"
        small
    />
{/if}

