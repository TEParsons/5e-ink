<script>
    import { Button } from "@svelte/einkui/button";
    import { Card } from "@svelte/einkui/card";
    import { Icon } from "@svelte/einkui/icon";
    import { NumberInput } from "@svelte/einkui/input";
    import { sortCoins } from "$lib/utils";
    import { base } from '$app/paths';
    import { sentenceCase } from "text-case";

    let {
        currency=$bindable()
    } = $props()

    let sortedCoins = $derived(sortCoins(currency))
</script>


{#if !Object.entries(currency).every(
    ([unit, value]) => value === sortedCoins[unit]
)}
    <Button 
        label="Sort"
        onclick={evt => Object.assign(currency, sortedCoins)}
    />
{/if}

{#each [
    "copper", "silver", "electrum", "gold", "platinum"
] as unit}
    <Card
        flush
        ghost
    >
        <Icon 
            src="{base}/assets/coins/{unit}.svg#root"
            alt={unit}
            square
        />
        <NumberInput
            bind:value={currency[unit]}
            min=0
            interval=1
            comfy
            large
        >
            {#snippet title()}
                <Icon 
                    src="{base}/assets/coins/{unit}.svg#root"
                    alt={unit}
                />
                {sentenceCase(unit)}
            {/snippet}
        </NumberInput>
    </Card>
{/each}