<script>
    import { Select, Option } from "@svelte/einkui/select";
    import { NumberInput } from "@svelte/einkui/input";
    import { Button } from "@svelte/einkui/button";

    let {
        buff=$bindable(),
        label,
        actions=["add", "set"],
        showLabel=false
    } = $props()
</script>
<div class=container>
    {#if buff}
        <Select
            bind:selection={
                () => actions.filter(key => key in buff).at?.(0),
                (value) => {
                    for (let key of actions) {
                        if (key in buff) {
                            delete buff[key]
                        }
                    }
                    buff[value] = buff[value] || 0
                }
            }
            label={showLabel ? label : ""}
        >
            {#if actions.includes("add")}
                <Option 
                    label="Add"
                    value="add"
                    comfy
                    stretch
                />
            {/if}
            {#if actions.includes("perlevel")}
                <Option 
                    label="Add per level"
                    value="perlevel"
                    comfy
                    stretch
                />
            {/if}
            {#if actions.includes("sub")}
                <Option 
                    label="Subtract"
                    value="sub"
                    comfy
                    stretch
                />
            {/if}
            {#if actions.includes("set")}
                <Option 
                    label="Set minimum"
                    value="set"
                    comfy
                    stretch
                />
            {/if}
        </Select>
        {#if buff?.add !== undefined}
            <NumberInput 
                title="Add to {label.toLowerCase()}"
                bind:value={buff.add}
                large
            />
        {/if}
        {#if buff?.perlevel !== undefined}
            <NumberInput 
                title="Add to {label.toLowerCase()} each level"
                bind:value={buff.perlevel}
            />
        {/if}
        {#if buff?.sub !== undefined}
            <NumberInput 
                title="Subtract from {label.toLowerCase()}"
                bind:value={buff.sub}
            />
        {/if}
        {#if buff?.set !== undefined}
            <NumberInput 
                title="Set a minimum {label.toLowerCase()}"
                bind:value={buff.set}
            />
        {/if}
    {:else}
        <Button 
            label="+ Buff {label.toLowerCase()}"
            onclick={evt => buff = {}}
            small
        />
    {/if}
</div>

<style>
    .container {
        display: flex;
        flex-direction: row;
        gap: .5rem;
        align-items: end;
    }
</style>