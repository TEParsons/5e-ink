<script>
    import ActionView from "./Action.svelte"

    let {
        trait=$bindable()
    } = $props()

</script>


<ActionView 
    action={trait}
/>