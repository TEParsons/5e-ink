<script>
    import { getContext } from "svelte";
    import { Icon } from "@svelte/einkui/icon";
    import CharacterCtrl from "./Character.svelte";
    import schema from "$lib/schemas/character.schema.json"
    import { recursiveDefaults } from "$lib/schemas"
    import Cerys from "$lib/characters/cerys.json";
    import Paran from "$lib/characters/paran.json";
    import Yiig from "$lib/characters/yiig.json";
    import { current, characters } from "$lib/characters";
    import { Button } from "@svelte/einkui/button";

    let stats = getContext("stats");
    let prefs = getContext("prefs");

    function newCharacter(evt) {
        // wipe stats array
        for (var key in stats) delete stats[key];
        // assign defaults from schema
        Object.assign(
            stats, recursiveDefaults(schema)
        )
    }

    async function loadCharacter(evt) {
        // get file handle from system dialog
        let handle = await window.showOpenFilePicker({
            types: [
                {
                    description: "JSON Character Sheet",
                    accept: {
                        "text/json": [".json"]
                    }
                }
            ]
        });
        // get file blob from handle
        let file = await handle[0].getFile();
        // get content from file
        let content = await file.text();
        // parse JSON
        let data = JSON.parse(content);
        // validate and sanitize
        data = validate(data)
        // apply data
        Object.assign(stats, data)
    }

    async function saveCharacter(evt) {
        // get file handle from system dialog
        let handle = await window.showSaveFilePicker({
            types: [
                {
                    description: "JSON Character Sheet",
                    accept: {
                        "text/json": [".json"]
                    }
                }
            ],
            suggestedName: `${stats.details.name.replace(" ", "-")}.json`
        });
        // get file writable from handle
        let file = await handle.createWritable();
        // stringify JSON
        let content = JSON.stringify(stats, null, 4);
        // write to file
        file.seek(0);
        file.write(content);
        file.close();
    }

    async function resetCharacters(evt) {
        // reset characters from loaded JSON
        Object.assign(
            characters,
            {
                cerys: Cerys,
                paran: Paran,
                yiig: Yiig
            }
        )
        // reset current char stats
        Object.assign(
            stats,
            characters[current.index]
        )
    }
</script>


<div class=page>
    <Icon 
        src="/assets/logo.svg#root"
        size=15rem
        color="var(--text-on-base)"
    />
    
    <CharacterCtrl />
    <div class=file-ctrls>
        <!-- <button onclick={newCharacter}>New Character</button> -->
        <Button
            label="Import Character"
            onclick={loadCharacter}
            comfy
            stretch
            center
        />
        <Button
            label="Export Character"
            onclick={saveCharacter}
            comfy
            stretch
            center
        />
        <Button
            label="Reset Character"
            onclick={resetCharacters}
            comfy
            stretch
            center
        />
    </div>
</div>

<style>
    .page {
        margin: auto;
        max-width: 20cm;
        padding: 1rem;

        display: flex;
        flex-direction: column;
        gap: 2rem;
    }

    .file-ctrls {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
</style>