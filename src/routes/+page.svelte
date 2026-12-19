<script>
    import { onMount, setContext } from "svelte";
    import { init } from "@svelte/einkui";
    import AbilitiesPage from "./Abilities.svelte";
    import SpellsPage from "./Spells.svelte";
    import CombatPage from "./Combat.svelte";
    import InventoryPage from "./Inventory.svelte";
    import BioPage from "./Bio.svelte";
    import SettingsPage from "./Settings.svelte";
    import { Notebook, NotebookPage, NotebookGap } from "@svelte/einkui/notebook";
    import { cache, setCharacter, getCharacter } from "$lib/character";

    // legacy stuff
    let prefs = $state({
        printing: false,
        edit: false
    })
    setContext("prefs", prefs)

    // get character
    let character = $derived(
        getCharacter()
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
    // init ui
    onMount(() => {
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
        {prefs.printing ? character?.details?.name : character?.details?.name ? `5e Ink: ${character?.details?.name}` : "5e Ink"}
    </title>
</svelte:head>

<div class=content>
    <Notebook
        comfy
        center
        disabled={!character}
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
        <NotebookPage
            icon="✨"
            aria-label="Spells"
            stretch
            comfy
            hidden={!character?.caster}
        >
            <SpellsPage />
        </NotebookPage>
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
        background-color: var(--einkui-color-base);
        color: var(--einkui-color-text-on-base);
    }

    :global(.notebook-page),
    :global(dialog) {
        box-sizing: border-box;
        width: 100%;
    }
    :global(.notebook-page.comfy) {
        padding: 2em calc(max(50% - 25rem, 2em)) !important;
    }
</style>
