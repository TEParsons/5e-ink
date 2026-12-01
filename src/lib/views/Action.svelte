<script>
    import { Text } from "@svelte/einkui/text";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { DialogButton } from "@svelte/einkui/dialog";
    import { getCharacter } from "$lib/character";
    import { onMount } from "svelte";

    let {
        action=$bindable()
    } = $props()

    let character = $derived(getCharacter());

    // make any changes to a buffer
    let temp = $state({
        pool: undefined
    });
    function resetTemp() {
        temp.pool = $state.snapshot(character.current.pools[action.pool])
    }
    function applyTemp() {
        character.current.pools[action.pool] = $state.snapshot(temp.pool)
    }
    onMount(resetTemp)
</script>


<Text 
    value={action.description}
    paragraph
/>

{#if action.pool}
    <SlotsSlider
        label="**{character.pools[action.pool].name} charges**"
        bind:value={temp.pool}
        total={character.pools[action.pool].total}
        inverse
        round
    />
{/if}

<DialogButton 
    action=OK 
    onclick={applyTemp}
    force
/>
<DialogButton 
    action=CANCEL
    onclick={resetTemp}
    force
/>
