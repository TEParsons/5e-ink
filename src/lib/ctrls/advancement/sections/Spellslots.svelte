<script>
    import { Button } from "@svelte/einkui/button";
    import { NumberInput } from "@svelte/einkui/input";
    import { sentenceCase } from "text-case";

    let {
        spellslots=$bindable()
    } = $props()
</script>

{#each [
    "first",
    "second",
    "third",
    "fourth",
    "fifth",
    "sixth",
    "seventh",
    "eighth",
    "ninth"
] as level}
    {#if level in spellslots}
        <NumberInput 
            label="{sentenceCase(level)} level spellslots"
            bind:value={spellslots[level]}
            large
        />
    {:else}
        <Button 
            label="+ Add {level} level spellslots"
            onclick={evt => spellslots[level] = 0}
        />
    {/if}
{/each}