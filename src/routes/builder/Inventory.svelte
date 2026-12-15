<script>
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { DetailsButton } from "@svelte/einkui/details";
    import { DialogButton } from "@svelte/einkui/dialog";
    import { Button } from "@svelte/einkui/button";
    import { ItemView } from "$lib/views";
    import { CurrencyCtrl, ItemCtrl } from "$lib/ctrls";
    import { getCharacter } from "$lib/character";

    let character = $derived(getCharacter());

    let temp = $state({})
</script>

<section id=currency>
    <CurrencyCtrl bind:currency={character.inventory.currency} />
</section>

<section id=items>
    <h3>Items</h3>
    <Array
        flush
    >
        {#each Object.entries(character.inventory.items) as [i, item]}
            <ArrayItem>
                <DetailsButton
                    label={item.name}
                    title={item.name}
                    onopen={evt => temp = character.inventory.items[i]}
                    stretch
                    square
                    ghost
                >
                    <ItemCtrl 
                        bind:item={temp}
                    />
                    <DialogButton 
                        label="Delete item"
                        onclick={evt => delete character.inventory.items[i]}
                        confirmation
                    />
                    <DialogButton 
                        onclick={evt => character.inventory.items[i] = $state.snapshot(temp)}
                        action=OK
                    />
                    <DialogButton action=CANCEL />
                </DetailsButton>
            </ArrayItem>
        {/each}
        <DetailsButton 
            title="New item"
            label="+ Add item"
            onopen={evt => temp = {}}
            square
            stretch
            ghost
        >
            <ItemCtrl bind:item={temp} />

            <DialogButton 
                onclick={evt => character.inventory.items.push($state.snapshot(temp))}
                action=OK
            />
            <DialogButton action=CANCEL />
        </DetailsButton>
    </Array>
</section>

<style>
    #currency {
        display: flex;
        flex-direction: row;
        justify-content: end;
        align-items: center;
        gap: 1rem;
    }
</style>