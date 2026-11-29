<script>
    import { getContext } from "svelte";
    import { DetailsButton } from "@svelte/einkui/details";
    import { Button } from "@svelte/einkui/button";
    import { DialogButton } from "@svelte/einkui/dialog";
    import { ItemView } from "$lib/views"

    let {
        item=$bindable()
    } = $props()

    let temp = $state({})
</script>


<DetailsButton
    title={item.name}
    label={item.name}
    ontoggle={(evt, expanded) => {
        // only on open, not on close
        if (!expanded) return
        // store item's state
        Object.assign(temp, $state.snapshot(item))
    }}
    stretch
    square
    ghost
>
    <ItemView 
        bind:item={temp}
    />

    {#snippet buttons()}
        <DialogButton 
            action=OK 
            onclick={evt => Object.assign(item, temp)} 
        />
        <DialogButton action=CANCEL />
    {/snippet}
</DetailsButton>
