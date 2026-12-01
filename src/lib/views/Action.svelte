<script>
    import { Text } from "@svelte/einkui/text";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { getCharacter } from "$lib/character";

    let {
        action=$bindable()
    } = $props()

    let character = $derived(getCharacter())
</script>


<Text 
    value={action.description}
/>

{#if action.pool}
    <SlotsSlider
        label="**{character.pools[action.pool].name} charges**"
        bind:value={character.current.pools[action.pool]}
        total={character.pools[action.pool].total}
        inverse
        round
    />
{/if}