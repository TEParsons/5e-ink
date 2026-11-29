<script>
    import { NumberInput } from "@svelte/einkui/input";
    let {
        item=$bindable(),
        edit=$bindable()
    } = $props();
</script>


<div class=quantity-ctrl>
    Quantity: 
    <NumberInput 
        bind:value={item.params.quantity}
        min={0}
        edit
    />
</div>

<style>
    .quantity-ctrl {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: start;
        gap: .5rem;
    }
</style>