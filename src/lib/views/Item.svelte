<script>
    import { TextCtrl, MarkdownCtrl, EditToggle, Break } from "$lib/ui/ctrls";
    import { AttackView, ActionView } from "$lib/views";
    import ItemSchema from "$lib/schemas/item.schema.json";
    import { itemTypes, recursiveDefaults } from "$lib/schemas";
    import { getContext, setContext } from "svelte";
    import { params } from "$lib/views/items";
    import { Select, Option } from "@svelte/einkui/select";
    import { SwitchButton } from "@svelte/einkui/button";

    let prefs = getContext("prefs");

    let {
        item=$bindable(),
        edit=$bindable()
    } = $props()

    let ParamsComponent = $derived(
        params[item.type]
    )

    setContext("snippets", {tagline: tagline})
    
</script>

{#snippet tagline(item)}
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
{/snippet}

<div class=item-view>
    <div class=tagline>
        {@render tagline(item)}
    </div>
    {#if item.description || edit}
        <MarkdownCtrl
            bind:value={item.description}
            edit={edit}
        />
    {/if}
    {#each Object.entries(item.grants?.attacks || []) as [i, attack]}
        <AttackView 
            bind:attack={item.grants.attacks[i]}
            edit={edit}
        />
    {/each}
    {#each Object.entries(item.grants?.actions || []) as [i, action]}
        <ActionView 
            bind:action={item.grants.actions[i]}
            edit={edit}
        />
    {/each}
    <ParamsComponent
        bind:item={item}
        bind:edit={edit}
    />
    <SwitchButton 
        bind:checked={item.equipped}
        labels={["Equipped", "Backpack"]}
        comfy
    />
</div>

<style>
    .heading {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
    }

    .item-view {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }

    .tagline {
        position: relative;
    }
</style>