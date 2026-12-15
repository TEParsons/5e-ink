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
        attack=$bindable(),
        remove=() => {d}
    } = $props()
</script>

<Card
    comfy
>
    <div class=ctrls>
        <TextInput 
            label=Name
            bind:value={attack.name}
        />
        <TextInput 
            label=Description
            bind:value={attack.description}
            lines=10
        />

        <Button
            label="Remove attack"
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
</style>