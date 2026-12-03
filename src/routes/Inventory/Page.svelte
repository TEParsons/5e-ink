<script>
    import { getContext, setContext } from "svelte";
    import ItemCtrl from "./ItemCtrl.svelte";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { Card } from "@svelte/einkui/card";
    import { Icon } from "@svelte/einkui/icon";
    import { Button } from "@svelte/einkui/button";
    import { NumberInput } from "@svelte/einkui/input";
    import { DetailsButton } from "@svelte/einkui/details";
    import { sentenceCase } from "text-case";
    import { ItemView } from "$lib/views";
    import { sortCoins } from "$lib/utils";
    import { getCharacter } from "$lib/character";

    let stats = getContext("stats");
    let character = $derived(getCharacter());

    let sortedCoins = $derived(sortCoins(character.inventory.currency))
</script>

<section id=currency>
    {#if !Object.entries(character.inventory.currency).every(
        ([unit, value]) => value === sortedCoins[unit]
    )}
        <Button 
            label="Sort"
            onclick={evt => Object.assign(character.inventory.currency, sortedCoins)}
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
                src="/assets/coins/{unit}.svg#root"
                alt={unit}
                square
            />
            <NumberInput
                bind:value={character.inventory.currency[unit]}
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
        </Card>
    {/each}
</section>

{#each [true, false] as equipped}
    <section id={equipped ? "eqipped" : "backpack"}>
        <h3>{equipped ? "Equipped" : "Backpack"}</h3>
        <Array
            flush
        >
            {#each character.inventory.items.filter(item => item.equipped === equipped) as item}
                <ArrayItem>
                    <DetailsButton
                        label={item.name}
                        title={item.name}
                        stretch
                        square
                        ghost
                    >
                        <ItemView 
                            item={item}
                            bind:equipped={item.equipped}
                            bind:quantity={item.quantity}
                        />
                    </DetailsButton>
                </ArrayItem>
            {/each}
        </Array>
    </section>
{/each}

<style>
    #currency {
        display: flex;
        flex-direction: row;
        justify-content: end;
        align-items: center;
        gap: 1rem;
    }
</style>