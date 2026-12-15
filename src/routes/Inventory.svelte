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
            <DetailsButton 
                title="New item"
                label="+ Add item"
                onopen={evt => temp = {equipped: equipped}}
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