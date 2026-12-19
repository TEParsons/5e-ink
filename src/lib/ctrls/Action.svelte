<script>
    import { Card } from "@svelte/einkui/card";
    import { TextInput, NumberInput } from "@svelte/einkui/input";
    import { Chips } from "@svelte/einkui/chips";
    import { Select, Option } from "@svelte/einkui/select";
    import { Button } from "@svelte/einkui/button";
    import { getCharacter } from "$lib/character";

    let character = $derived(
        getCharacter()
    )

    let {
        action=$bindable(),
        remove=() => {}
    } = $props()

    $effect(() => {
        if (!action.time) attack.time = {}
    })
</script>

<Card
    comfy
>
    <div class=ctrls>
        <TextInput 
            label=Name
            bind:value={action.name}
        />
        {#if action.time}
            Time
            <div class=time-ctrls>
                <NumberInput 
                    bind:value={action.time.amount}
                />
                <Select
                    bind:selection={action.time.type}
                >
                    <Option 
                        value="action"
                        label="Action"
                        initial
                    />
                    <Option 
                        value="bonusaction"
                        label="Bonus action"
                        initial
                    />
                    <Option 
                        value="reaction"
                        label="Reaction"
                        initial
                    />
                </Select>
            </div>
        {/if}
        {#if "pool" in action}
            <Select 
                label="Pool"
                bind:selection={action.pool}
            >
                {#each Object.entries(character.pools) as [key, pool]}
                    <Option 
                        value={key}
                        label={pool.name}
                    />
                {/each}
                <Option
                    value={undefined}
                    label=None
                />
            </Select>
        {:else}
            <Button 
                label="Add pool"
                onclick={evt => action.pool = undefined}
            />
        {/if}
        <TextInput 
            label=Description
            bind:value={action.description}
            lines=10
        />

        <Button
            label="Remove action"
            onclick={remove}
            confirmation
        />
    </div>
</Card>

<style>
    .ctrls {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
    .time-ctrls {
        display: flex;
        flex-direction: row;
        gap: .5rem;
    }
</style>