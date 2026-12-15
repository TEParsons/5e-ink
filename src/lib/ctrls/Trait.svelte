<script>
    import { Card } from "@svelte/einkui/card";
    import { TextInput } from "@svelte/einkui/input";
    import { Chips } from "@svelte/einkui/chips";
    import Button from "@svelte/einkui/button/Button.svelte";

    let {
        trait=$bindable(),
        remove=evt => {}
    } = $props()
</script>

<Card
    comfy
>
    <div class=ctrls>
        <TextInput 
            label=Name
            bind:value={trait.name}
        />
        <Chips 
            label=Tags
            bind:value={trait.tags}
            options={["combat", "narrative"]}
            unique
        />
        <TextInput 
            label=Description
            bind:value={trait.description}
            lines=10
        />

        <Button
            label="Remove trait"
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