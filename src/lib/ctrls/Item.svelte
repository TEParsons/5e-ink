<script>
    import { TextInput } from "@svelte/einkui/input"
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { SwitchButton } from "@svelte/einkui/button";
    import { NumberInput } from "@svelte/einkui/input";
    import { Select, Option } from "@svelte/einkui/select";
    import AdvancementCtrl from "./Advancement.svelte";
    import { sentenceCase } from "text-case";

    let {
        item=$bindable()
    } = $props()
</script>

<div class=container>
    <TextInput 
        label=Name
        bind:value={item.name}
    />
    <Select
        label=Type
        bind:selection={item.type}
    >
        {#each ["weapon", "armour", "consumable", "container", "clothing", "tool", "book", "misc"] as itemtype}
            <Option 
                value={itemtype}
                label={sentenceCase(itemtype)}
                comfy
                stretch
            />
        {/each}
    </Select>
    <TextInput 
        label=Description
        bind:value={item.description}
        lines=10
    />
    <Checkbox 
        label="Grants..."
        bind:checked={
            () => "grants" in item,
            (value) => {
                if (value) {
                    item.grants = {}
                } else {
                    delete item.grants
                }
            }
        }
    />
    {#if item.grants}
        <AdvancementCtrl bind:advancement={item.grants} />
    {/if}
    <Checkbox 
        label="Consumable?"
        bind:checked={
            () => typeof item.quantity === "number",
            (value) => {
                if (value) {
                    item.quantity = 1
                } else {
                    delete item.quantity
                }
            }
        }
    />
    {#if typeof item.quantity === "number"}
        <NumberInput 
            label="**Quantity**"
            bind:value={item.quantity}
        />
    {/if}
    <SwitchButton 
        bind:checked={item.equipped}
        labels={["Equipped", "Backpack"]}
        comfy
    />
</div>

<style>
    .container {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
</style>