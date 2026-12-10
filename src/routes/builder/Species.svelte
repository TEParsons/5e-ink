
<script>
    import { Select, Option } from "@svelte/einkui/select";
    import { AdvancementCtrl } from "$lib/ctrls/advancement";
    import { getCharacter } from "$lib/character";
    import { sentenceCase } from "text-case";

    let character = $derived(
        getCharacter()
    )

    let species = {
        aarakocra: {
            "name": "aarakocra",
            "size": "medium",
            "proficiencies": {
                "weapons": [
                ],
                "tools": [
                ],
                "languages": [
                    "common"
                ],
                "armour": []
            },
            "buffs": {
                "movement": {
                    "walk": {
                        "add": 25
                    },
                    "fly": {
                        "add": 50
                    }
                }
            },
            "traits": [
            ],
            "actions": [
                {
                    "name": "Talons",
                    "time": {
                        "type": "action",
                        "amount": 1
                    },
                    "description": "***Talons** Melee Attack:* -1 to hit, reach 5ft. *Hit:* 1d4 - 1 slashing damage."
                }
            ],
            "casting": {
                "spells": [
                    {
                        "name": "Gust of Wind",
                        "level": "second",
                        "range": {
                            "distance": "self",
                            "aoe": {
                                "line": {
                                    "wide": 10,
                                    "long": 60
                                }
                            }
                        },
                        "time": {
                            "type": "action",
                            "amount": 1
                        },
                        "components": [],
                        "duration": {
                            "type": "concentration",
                            "maximum": {
                                "minute": 1
                            }
                        },
                        "school": "evocation",
                        "description": "A Line of strong wind 60 feet long and 10 feet wide blasts from you in a direction you choose for the duration. Each creature in the Line must succeed on a Strength saving throw or be pushed 15 feet away from you in a direction following the Line. A creature that ends its turn in the Line must make the same save.\nAny creature in the Line must spend 2 feet of movement for every 1 foot it moves when moving closer to you.\nThe gust disperses gas or vapor, and it extinguishes candles and similar unprotected flames in the area. It causes protected flames, such as those of lanterns, to dance wildly and has a 50 percent chance to extinguish them.\nAs a Bonus Action on your later turns, you can change the direction in which the Line blasts from you."
                    }
                ]
            }
        },
        aasimar: {},
        dragonborn: {},
        dwarf: {
            "name": "dwarf",
            "size": "medium",
            "buffs": {
                "scores": {
                    "con": {
                        "add": 2
                    }
                },
                "movement": {
                    "walk": {
                        "add": 25
                    }
                }
            },
            "proficiencies": {
                "weapons": ["simple"],
                "tools": ["brewer"],
                "languages": ["common", "dwarvish"],
                "armour": []
            },
            "traits": [
                {
                    "name": "Darkvision",
                    "tags": ["combat", "narrative"],
                    "description": "Accustomed to life underground, you have superior vision in dark and dim conditions. You can see in dim light within 60 feet of you as if it were bright light, and in darkness as if it were dim light. You can't discern color in darkness, only shades of gray."
                },
                {
                    "name": "Dwarven Resilience",
                    "tags": ["combat", "narrative"],
                    "description": "You have advantage on saving throws against poison, and you have resistance against poison damage."
                },
                {
                    "name": "Stonecunning",
                    "tags": ["narrative"],
                    "description": "Whenever you make an Intelligence (History) check related to the origin of stonework, you are considered proficient in the History skill and add double your proficiency bonus to the check, instead of your normal proficiency bonus."
                },
                {
                    "name": "Dwarven Toughness",
                    "tags": ["buff"],
                    "description": "Your hit point maximum increases by 1, and it increases by 1 every time you gain a level.",
                    "effect": {
                        "maxhp": {
                            "flat": 1,
                            "perlevel": 1
                        }
                    }
                }
            ],
            "actions": []
        },
        elf: {},
        gnome: {},
        goliath: {},
        halfling: {},
        human: {},
        orc: {
            "name": "orc",
            "size": "medium",
            "proficiencies": {
                "weapons": [
                    "simple"
                ],
                "tools": [
                    "brewer"
                ],
                "languages": [
                    "orcish"
                ],
                "armour": []
            },
            "buffs": {
                "movement": {
                    "walk": {
                        "add": 30
                    }
                }
            },
            "traits": [
                {
                    "name": "Darkvision",
                    "tags": [
                        "combat",
                        "narrative"
                    ],
                    "description": "Accustomed to life underground, you have superior vision in dark and dim conditions. You can see in dim light within 60 feet of you as if it were bright light, and in darkness as if it were dim light. You can't discern color in darkness, only shades of gray."
                },
                {
                    "name": "Relentless Endurance",
                    "tags": [
                        "combat"
                    ],
                    "pool": "relentless-endurance",
                    "description": "When you are reduced to 0 Hit Points but not killed outright, you can drop to 1 Hit Point instead. Once you use this trait, you can't do so again until you finish a Long Rest"
                }
            ],
            "pools": {
                "relentless-endurance": {
                    "name": "Relentless Endurance",
                    "add": 1,
                    "refresh": {
                        "longrest": "*"
                    }
                },
                "adrenaline-rush": {
                    "name": "Adrenaline Rush",
                    "add": 3,
                    "refresh": {
                        "longrest": "*",
                        "shortrest": "*"
                    }
                }
            },
            "actions": [
                {
                    "name": "Adrenaline Rush",
                    "time": {
                        "type": "bonusaction",
                        "amount": 1
                    },
                    "pool": "adrenaline-rush",
                    "description": "You can take the Dash action as a Bonus Action. When you do so, you gain a number of Temporary Hit Points equal to your Proficiency Bonus."
                }
            ]
        },
        tiefling: {}
    }
    let subspecies = {
        dragonborn: {
            black: {},
            blue: {},
            brass: {},
            bronze: {},
            copper: {},
            gold: {},
            green: {},
            red: {},
            silver: {},
            white: {},
        },
        dwarf: {
            hill: {
                "name": "hill",
                "buffs": {
                    "scores": {
                        "wis": {
                            "add": 1
                        }
                    },
                    "maxhealth": {
                        "perlevel": 1
                    }
                }
            },
            mountain: {},
        },
        elf: {
            drow: {},
            high: {},
            wood: {},
        },
        goliath: {
            cloud: {},
            fire: {},
            frost: {},
            hill: {},
            stone: {},
            storm: {},
        },
        human: {
            standard: {},
            variant: {},
        },
        tiefling: {
            abyssal: {},
            cthonic: {},
            infernal: {},
        }   
    }
</script>

<section id=species>
    <h3>Species</h3>
    Your character's species will impart an advancement; choose from the list below, then add any modifications you'd like to homebrew in.
    <Select 
        bind:selection={
            () => character.species?.name,
            (value) => Object.assign(character.species, species[value])
        }
    >
        {#each Object.keys(species) as specie}
            <Option 
                label={sentenceCase(specie)}
                value={specie}
                stretch
            />
        {/each}
    </Select>

    <AdvancementCtrl 
        bind:advancement={character.species}
    />
</section>
{#if character.species?.name in subspecies}
    <section id=subspecies>
        <h3>Subspecies</h3>
        Your character's species has subspecies, each will grant a different advancement. Choose one from below.
        <Select
            bind:selection={
                () => character.species?.subtype?.name,
                (value) => Object.assign(character.species.subtype, subspecies[character.species.name][value])
            }
        >
            {#each Object.keys(subspecies[character.species?.name]) as sub}
                <Option 
                    label={sentenceCase(sub)}
                    value={sub}
                />
            {/each}
        </Select>

        <AdvancementCtrl 
            bind:advancement={character.species.subtype}
        />
    </section>
{/if}

<style>
    section {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
</style>