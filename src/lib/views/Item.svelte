<script>
    import { DialogButton } from "@svelte/einkui/dialog";
    import { Select, Option } from "@svelte/einkui/select";
    import { SwitchButton } from "@svelte/einkui/button";
    import { NumberInput } from "@svelte/einkui/input";
    import { Text } from "@svelte/einkui/text";
    import { AttackView, ActionView } from "$lib/views";
    import ItemSchema from "$lib/schemas/item.schema.json";
    import { onMount } from "svelte";

    let {
        item,
        equipped=$bindable(),
        quantity=$bindable()
    } = $props()

    // make any changes to a buffer
    let temp = $state({});
    function resetTemp() {
        temp.equipped = $state.snapshot(equipped)
        temp.quantity = $state.snapshot(quantity)
    }
    function applyTemp() {
        equipped = $state.snapshot(temp.equipped)
        quantity = $state.snapshot(temp.quantity)
    }
    onMount(resetTemp)
</script>


<i>
    {item.type}
    {#if item.weight}
        |
        {#if item.weight}
            {item.weight.lb}lb.
        {/if}
    {/if}
    {#if item.cost}
        |
        {#each Object.keys(ItemSchema.properties.cost.properties) as unit}
            {#if item.cost[unit]}
                {item.cost[unit]}{unit}
            {/if}
        {/each}
    {/if}
</i>

{#if item.description}
    <Text
        value={item.description}
        paragraph
    />
{/if}
<!-- {#each item.grants?.attacks || [] as attack}
    <h4>{attack.name}</h4>
    <AttackView 
        attack={attack}
    />
{/each}
{#each item.grants?.actions || [] as action}
    <h4>Action: {action.name}</h4>
    <ActionView 
        action={action}
    />
{/each} -->
<div class=ctrls>
    {#if typeof item.quantity === "number"}
        <NumberInput 
            label="**Quantity**"
            bind:value={temp.quantity}
        />
    {/if}
    <SwitchButton 
        bind:checked={temp.equipped}
        labels={["Equipped", "Backpack"]}
        comfy
    />
</div>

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

<style>
    .ctrls {
        display: flex;
        flex-direction: column;
        align-items: start;
        gap: 1rem;
        justify-content: space-between;
    }
</style>