<script>
    import { marked } from "marked";
    import { getContext } from "svelte";
    import TextCtrl from "./Text.svelte";

    let prefs = getContext("prefs");

    let {
        value=$bindable(),
        edit=prefs.edit
    } = $props();

    let rendered = $derived.by(() => {
        try {
            return marked(value)
        } catch (err) {
            console.error(
                `Failed to render text: \n${value}\n\n...with error:\n${err}`
            )
            throw err

            return value
        }
    })
</script>

{#if edit}
    <TextCtrl
        bind:value={value}
        multiline
        edit
    />
{:else}
    <div class=markdown>
        {@html rendered}
    </div>
{/if}