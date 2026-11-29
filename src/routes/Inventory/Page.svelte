<script>
    import { getContext, setContext } from "svelte";
    import CurrencyCtrl from "./CurrencyCtrl.svelte";
    import ItemCtrl from "./ItemCtrl.svelte";
    import NewItemCtrl from "./NewItemCtrl.svelte";
    import { Array, ArrayItem } from "@svelte/einkui/array";

    let stats = getContext("stats");
</script>

<div class=page>
    <CurrencyCtrl />

    <Array
        label="### Equipped"
        flush
    >
        {#each Object.keys(stats.inventory.items) as i}
            {#if stats.inventory.items[i].equipped}
                <ArrayItem>
                    <ItemCtrl bind:item={stats.inventory.items[i]} />
                </ArrayItem>
            {/if}
        {/each}
        <NewItemCtrl equipped />
    </Array>

    <Array
        label="### Backpack"
        flush
    >
        {#each Object.keys(stats.inventory.items) as i}
            {#if !stats.inventory.items[i].equipped}
                <ArrayItem>
                    <ItemCtrl bind:item={stats.inventory.items[i]} />
                </ArrayItem>
            {/if}
        {/each}
        <NewItemCtrl />
    </Array>
</div>

<style>
    .page {
        margin: auto;
        max-width: 20cm;
        padding: 1rem;
    }
    .items-list {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        border: 1px solid transparent;
        border-radius: .5rem;
    }
</style>