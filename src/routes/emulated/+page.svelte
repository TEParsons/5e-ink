<script>
    import { Emulator } from "@svelte/einkui/emulator";
    import { base } from '$app/paths';
</script>

<div class=page>
    <Emulator 
        src={base}
    />
</div>

<style>
    div {
        display: flex;
        position: fixed;
        inset: 0 0 0 0;
    }
</style>