<script>
    import { Card } from "@svelte/einkui/card";
    import { Button } from "@svelte/einkui/button";
    import { TextInput } from "@svelte/einkui/input";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { Select, Option } from "@svelte/einkui/select";
    import { Dialog, DialogButton } from "@svelte/einkui/dialog";
    import BuffCtrl from "./BuffCtrl.svelte";
    import { getCharacter } from "$lib/character";

    let character = $derived(
        getCharacter()
    )

    let {
        pools=$bindable()
    } = $props()

    let show = $state({
        newPool: false
    })
    let temp = $state({
        newPool: ""
    })
</script>

{#each Object.entries(pools || []) as [i, pool]}
    <Card
        comfy
    >
        <div class=ctrls>
            <BuffCtrl 
                bind:buff={pools[i]}
                label={i}
                actions={["add", "set"]}
            />
            <Checkbox 
                bind:checked={
                    () => pool.name !== undefined || pool.description !== undefined,
                    (value) => {
                        if (value) {
                            pool.name = i
                            pool.description = ""
                        } else {
                            delete pool.name
                            delete pool.description
                        }
                    }
                }
                label="Set pool details?"
            />
            {#if pool.name !== undefined || pool.description !== undefined}
                <TextInput 
                    label="Name"
                    bind:value={pool.name}
                />
                <TextInput 
                    label="Description"
                    bind:value={pool.description}
                    lines=10
                />
                {#each ["long", "short"] as key}
                    <Select
                        label="Restore on {key} rest"
                    >
                        <Option 
                            label="None"
                            value={undefined}
                            initial
                        />
                        {#each Object.keys(Array.from(Array(character.pools[i].total))).slice(1) as n}
                            <Option 
                                label={n}
                                value={n}
                            />
                        {/each}
                        <Option 
                            label="All"
                            value="*"
                        />
                    </Select>
                {/each}
            {/if}
        </div>
    </Card>
{/each}
<Button 
    label="+ Add pool"
    onclick={evt => {
        if (!pools) {
            pools = {}
        }
        show.newPool = true
    }}
    small
/>

<Dialog
    title="Pool name"
    bind:shown={show.newPool}
    onclick={evt => temp.newPool = ""}
>
    <TextInput 
        bind:value={temp.newPool}
    />
    {#snippet buttons()}
        <DialogButton action=CANCEL />
        <DialogButton 
            action=OK
            onclick={evt => pools[temp.newPool] = {}}
        />
    {/snippet}
</Dialog>

<style>
    .ctrls {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
</style>