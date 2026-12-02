<script>
    import { onMount, setContext } from "svelte";
    import { init } from "@svelte/einkui";
    import AbilitiesPage from "./Abilities/Page.svelte";
    import SpellsPage from "./Spells/Page.svelte";
    import CombatPage from "./Combat/Page.svelte";
    import InventoryPage from "./Inventory/Page.svelte";
    import BioPage from "./Bio/Page.svelte";
    import SettingsPage from "./Settings/Page.svelte";
    import { Notebook, NotebookPage, NotebookGap } from "@svelte/einkui/notebook";
    import { characters, current } from "$lib/characters";
    import { presets, cache, setCharacter, getCharacter } from "$lib/character";

    let character = $derived(
        getCharacter()
    )
    setContext("stats", current.stats)

    let prefs = $state({
        printing: false,
        edit: false
    })
    setContext("prefs", prefs)

    // if no class has a spellcasting ability, we don't need a spells page
    let caster = $derived(
        Object.values(current.stats.class || {}).every(val => val.spellcasting)
    )

    // setup load/save behaviour
    $effect(() => {
        if (character) {
            cache[character.id] = {
                current: $state.snapshot(character.current),
                inventory: $state.snapshot(character.inventory),
            }
        }
    })

    onMount(() => {
        // init ui
        init()
    })
</script>

<svelte:window 
    onbeforeprint={evt => prefs.printing = true}
    onafterprint={evt => prefs.printing = false}
    ondblclick={evt => evt.preventDefault()}
/>
<svelte:head>
    <title>
        {prefs.printing ? current.stats.details?.name : `5e Ink: ${current.stats.details?.name || "No character"}`}
    </title>
</svelte:head>

<div class=content>
    <Notebook
        comfy
        center
        disabled={!Object.keys(current.stats).length}
    >
        <NotebookPage
            icon="📋"
            aria-label="Abilities"
            stretch
            comfy
        >
            <AbilitiesPage />
        </NotebookPage>
        <NotebookPage
            icon="⚔︎"
            aria-label="Combat"
            stretch
            comfy
        >
            <CombatPage />
        </NotebookPage>
        {#if caster}
            <NotebookPage
                icon="✨"
                aria-label="Spells"
                stretch
                comfy
            >
                <SpellsPage />
            </NotebookPage>
        {/if}
        <NotebookPage
            icon="🪎"
            aria-label="Inventory"
            stretch
            comfy
        >
            <InventoryPage />
        </NotebookPage>
        <NotebookPage
            icon="👤"
            aria-label="Biography"
            stretch
            comfy
        >
            <BioPage />
        </NotebookPage>
        <NotebookPage
            icon="≡"
            aria-label="Settings"
            initial
            stretch
            comfy
        >
            <SettingsPage />
        </NotebookPage>
    </Notebook>
</div>

<style>
    .content {
        position: relative;
        width: 100vw;
        height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        background-color: var(--base);
        color: var(--text-on-base);
    }
</style>
