<script>
    import { onMount } from "svelte";
    import { init } from "@svelte/einkui";
    import { Notebook, NotebookPage } from "@svelte/einkui/notebook";
    import AbilitiesPage from "./Abilities.svelte";
    import ClassPage from "./Class.svelte";
    import SpeciesPage from "./Species.svelte";
    import InventoryPage from "./Inventory.svelte";
    import BioPage from "./Bio.svelte";
    import SettingsPage from "./Settings.svelte";
    import { cache, setCharacter, getCharacter } from "$lib/character";

    // get character
    let character = $derived(
        getCharacter()
    )
    // init ui
    onMount(() => {
        init()
    })
</script>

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
            icon="🎓"
            aria-label="Class"
            stretch
            comfy
        >
            <ClassPage />
        </NotebookPage>
        <NotebookPage
            icon="🧬"
            aria-label="Species"
            stretch
            comfy
        >
            <SpeciesPage />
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
