<script>
    import { getContext, onMount, untrack } from "svelte";
    import { SlotsSlider } from "@svelte/einkui/slider";
    import { getMaxHealth, longRest } from "$lib/utils.js";

    let stats = getContext("stats")
    

    let deathSaves = $state.raw(3);
    // reset saves on load
    onMount(() => deathSaves = 3);
</script>

<h3>Death saves</h3>
<div class=death-saves-ctrl>
    <span 
        class=death-save-label
        style:opacity={(6-deathSaves)/3}
    >Dead</span>
    <SlotsSlider
        bind:value={deathSaves}
        total={6}
        onchange={
            (evt, value) => {
                // on stablisation, reset health
                if (value === 6) stats.current.damage = getMaxHealth(stats) - 1
            }
        }
    />
    <span 
        class=death-save-label
        style:opacity={deathSaves/3}
    >Stable</span>
</div>

<style>
    .death-saves-ctrl {
        display: flex;
        flex-direction: row;
        gap: 1rem;
        justify-content: center;
    }
</style>