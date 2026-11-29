<script>
    import { DialogButton } from "@svelte/einkui/dialog";
    import { DetailsButton } from "@svelte/einkui/details";
    import { Button } from "@svelte/einkui/button";
    import { Icon } from "@svelte/einkui/icon";
    import { getContext } from "svelte";

    let {
        action=$bindable(),
        icon,
        children
    } = $props()

    let stats = getContext("stats")

    let restore = {
        action: $state.snapshot(action),
        pool: undefined
    }
    
    let name = $derived(action.name + (action.level ? ` (${action.level} level)` : ""))
</script>

<DetailsButton
    title={name}
    label={name}
    icon={icon}
    ontoggle={(evt, expanded) => {
        // only on open, not on close
        if (!expanded) return
        // store action's state
        restore.action = $state.snapshot(action);
        if (action.pool) {
            restore.pool = $state.snapshot(stats.current.pools?.[action.pool])
        }
    }}
    stretch
    square
    ghost
    children={children}
>
    {#snippet buttons()}
        <DialogButton action=OK />
        <DialogButton 
            action=CANCEL
            onclick={evt => {
                // reset action to its state on open
                Object.assign(action, restore.action)
                if (action.pool) {
                    stats.current.pools[action.pool] = restore.pool
                }
            }} 
        />
    {/snippet}
</DetailsButton>
