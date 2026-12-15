<script>
    import { getContext, onMount, onDestroy } from "svelte";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { getCharacter } from "$lib/character";

    let character = $derived(getCharacter())
    // reset saves on mount and unmount
    onMount(() => character.current.deathsaves = 0);
    onDestroy(() => character.current.deathsaves = 0);
</script>

<SlotsSlider
    bind:value={
        () => character.current.deathsaves + 3,
        value => character.current.deathsaves = value - 3
    }
    total={6}
    onchange={
        (evt, value) => {
            // on stablisation, reset health
            if (value === 6) character.current.damage = character.maxhealth - 1
        }
    }
>
    {#snippet label()}
        {#if character.current.deathsaves === -3}
            Dead.
        {:else if character.current.deathsaves < 0}
            Dying...
        {:else if character.current.deathsaves < 1}
            At risk...
        {:else}
            Stablising...
        {/if}
    {/snippet}
</SlotsSlider>
