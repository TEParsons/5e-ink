<script>
    import { TextCtrl } from "$lib/ui/ctrls";
    import { getContext } from "svelte";

    let stats = getContext("stats");
    let edit = getContext("edit");

    let species = {
        dragonborn: {
            name: "dragonborn",
            movement: {
                "walk": 30
            },
            size: "medium"
        },
        dwarf: {
            name: "dwarf",
            movement: {
                walk: 25
            },
            size: "medium"
        },
        elf: {
            name: "elf",
            movement: {
                walk: 30
            },
            size: "medium"
        },
        gnome: {
            name: "gnome",
            movement: {
                walk: 25
            },
            size: "small"
        },
        goliath: {
            name: "goliath",
            movement: {
                walk: 35
            },
            size: "medium"
        },
        halfling: {
            name: "halfling",
            movement: {
                walk: 30
            },
            size: "small"
        },
        orc: {
            name: "orc",
            movement: {
                walk: 30
            },
            size: "medium"
        },
        human: {
            name: "human",
            movement: {
                walk: 30
            },
            size: "medium",
        },
        tiefling: {
            name: "tiefling",
            movement: {
                walk: 30
            },
            size: "medium"
        }
    }

    let subtypes = {
        dragonborn: [
            "black",
            "blue",
            "brass",
            "bronze",
            "copper",
            "gold",
            "green",
            "red",
            "silver",
            "white"
        ],
        dwarf: [
            "hill",
            "mountain"
        ],
        elf: [
            "drow",
            "high",
            "wood"
        ],
        goliath: [
            "cloud",
            "fire",
            "frost",
            "hill",
            "stone",
            "storm"
        ],
        human: [
            "standard",
            "variant"
        ],
        tiefling: [
            "abyssal",
            "cthonic",
            "infernal"
        ]      
    }
</script>

<div class=species-ctrl>
{#if edit}
    <Select
        bind:selection={stats.species.name}
        onselect={(evt, value) => {
            Object.assign(stats.species, species[value])
        }}
    >
        {#each Object.keys(species) as value}
            <Option
                value={value}
                label={label[0].toUpperCase() + label.slice(1)}
            />
        {/each}
        {#if !(stats.species.name in species)}
            <Option
                value={stats.species.name}
                label={stats.species.name[0].toUpperCase() + stats.species.name.slice(1)}
            />
        {/if}
    </Select>
{:else}
    {stats.species.name[0].toUpperCase() + stats.species.name.slice(1)}
{/if}

{#if stats.species.subtype}
    (
    <TextCtrl
        bind:value={stats.species.subtype.name}
    />
    )
{/if}

</div>

<style>
    .species-ctrl {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 0.5rem;
    }
</style>