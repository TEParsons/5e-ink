<script>
    import { getContext } from "svelte";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { Icon } from "@svelte/einkui/icon";
    import { Button } from "@svelte/einkui/button";
    import { NumberInput } from "@svelte/einkui/input";
    import { sentenceCase } from "$lib/utils";

    let stats = getContext("stats");
    let prefs = getContext("prefs");

    let dialog = $state.raw();

    let order = [
        "copper", "silver", "electrum", "gold", "platinum"
    ]

    let sorted = $derived(sort(stats.inventory.currency))
    let isSorted = $derived(
        Object.keys(stats.inventory.currency).every(
            unit => stats.inventory.currency[unit] === sorted[unit]
        )
    )

    function sort(evt) {
        // get total currency as copper
        let total = (
            stats.inventory.currency.copper
            + stats.inventory.currency.silver * 10
            + stats.inventory.currency.electrum * 50
            + stats.inventory.currency.gold * 100
            + stats.inventory.currency.platinum * 1000
        )
        // sort into currency units
        return {
            copper: total % 10,
            silver: Math.floor(total % 50 / 10),
            electrum: Math.floor(total % 100 / 50),
            gold: Math.floor(total % 1000 / 100),
            platinum: Math.floor(total / 1000),
        }
    }
</script>

<div class=currency-ctrl>
    {#if !isSorted}
        <Button 
            icon=/assets/ui/sortcoins.svg#root
            label="Sort"
            onclick={evt => Object.assign(stats.inventory.currency, sorted)}
        />
    {/if}
    <Array
        ghost
        horizontal
    >
        {#each order as unit}
            <ArrayItem>
                <Icon 
                    src="/assets/coins/{unit}.svg#root"
                    alt={unit}
                />
                <NumberInput
                    bind:value={stats.inventory.currency[unit]}
                    min=0
                    interval=1
                    comfy
                    large
                >
                    {#snippet title()}
                        <Icon 
                            src="/assets/coins/{unit}.svg#root"
                            alt={unit}
                        />
                        {sentenceCase(unit)}
                    {/snippet}
                </NumberInput>
            </ArrayItem>
        {/each}
    </Array>
</div>

<style>
    .currency-ctrl {
        display: flex;
        flex-direction: row;
        justify-content: end;
        align-items: start;
        gap: .5rem;
    }

    .unit {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: .5rem;
        padding: .5rem;
        padding-top: 0;
    }
</style>