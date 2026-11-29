<script>
    import { getContext } from "svelte";
    import { DetailsButton } from "@svelte/einkui/details";
    import { Button } from "@svelte/einkui/button";
    import { DialogButton } from "@svelte/einkui/dialog";
    import { SpellView } from "$lib/views";
    import { sentenceCase } from "$lib/utils";

    let {
        spell=$bindable()
    } = $props()

    let stats = getContext("stats");

    let dialog = $state.raw();

    let timeLbl = $derived(`${spell.time.amount} ${{
        action: "Action",
        bonusaction: "Bonus Action",
        reaction: "Reaction"
    }[spell.time.type] || sentenceCase(spell.time.type)}`)

    let restore = {
        spellslots: undefined
    }
</script>

<DetailsButton
    title={spell.name}
    ontoggle={(evt, expanded) => restore.spellslots = $state.snapshot(stats.current.spellslots[spell.level])}
    stretch
    square
    ghost
>
    {#snippet label()}
        <div class=spell-summary>
            <span>{spell.name}</span> <span>{timeLbl}</span>
        </div>
    {/snippet}

    <SpellView 
        bind:spell={spell}
    />

    {#snippet buttons()}
        <DialogButton action=OK />
        <DialogButton 
            action=CANCEL
            onclick={evt => stats.current.spellslots[spell.level] = restore.spellslots}
        />
    {/snippet}
</DetailsButton>

<style>
    .spell-summary {
        display: flex;
        flex-direction: row;
        gap: .5rem;
        justify-content: space-between;
        width: 100%;
    }
</style>