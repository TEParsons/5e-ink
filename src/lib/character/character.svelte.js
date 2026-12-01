import { presets } from "./presets";


export class Character {

    // static stats

    details = $state({
        name: undefined,
        pronouns: undefined,
        alignment: undefined,
        avatar: undefined,
        backstory: undefined,
        personality: {
            traits: undefined,
            ideals: undefined,
            bonds: undefined,
            flaws: undefined
        },
        organisations: [],
        allies: [],
        enemies: []
    })
    scores = $state({
        str: undefined,
        con: undefined,
        dex: undefined,
        int: undefined,
        wis: undefined,
        chr: undefined
    })
    class = $state({})
    species = $state({
        name: undefined,
        size: undefined,
        buffs: {},
        subtype: {
            name: undefined,
            buffs: {}
        }
    })
    background = $state({
        name: undefined,
    })
    custom= $state({})

    // dynamic stats

    current = $state({
        damage: 0,
        hptemp: 0,
        pools: {},
        hitdice: {},
        spellslots: {}
    })
    inventory = $state({
        currency: {
            platinum: 0,
            gold: 0,
            electrum: 0,
            silver: 0,
            copper: 0
        },
        items: []
    })

    constructor(
        id
    ) {
        // store ID
        this.id = id
        // apply stats
        Object.assign(this.details, presets[id].details)
        Object.assign(this.scores, presets[id].scores)
        Object.assign(this.class, presets[id].class)
        Object.assign(this.species, presets[id].species)
        Object.assign(this.background, presets[id].background)
        Object.assign(this.custom, presets[id].custom)
        // get cached data
        let saved = JSON.parse(localStorage["5eink:characters"] || "{}")
        // load current and inventory if present
        if (id in saved) {
            Object.assign(this.current, saved[id].current)
            Object.assign(this.inventory, saved[id].inventory)
        }
    }

    /** @type {number} Total level, accounting for all classes */
    level = $derived(Object.values(this.class).reduce(
        (partial, val) => partial + Object.keys(val.levels).length,
        0
    ))

    /** @type {number} Proficiency modifier */
    proficiency = $derived(Math.floor((this.level - 1) / 4) + 2)

    /** @type {array<object>} Combined advancements from across all sources (species, subspecies, class, subclass, background and custom) */
    advancements = $derived([
        this.species,
        this.species.subtype,
        this.background,
        this.custom,
        ...Object.values(this.class).map(cls => Object.values(cls.levels)).flat(),
        ...Object.values(this.class).map(cls => cls.subtype?.advancements).flat(),
        ...this.inventory.items.map(item => item?.grants)
    ].filter(item => item))

    /** @type {object{string: number}} Ability scores, accounting for advancements via e.g. levelling */
    abilities = $derived.by(() => {
        let output = $state.snapshot(this.scores)
        // add anything from advancements
        for (let advancement of this.advancements) {
            for (let [key, buff] of Object.entries(advancement.buffs?.scores || {})) {
                // addition
                output[key] += buff?.add || 0
                // setting
                output[key] = Math.max(buff?.set || output[key])
            }
        }

        return output
    })

    /** @type {object<string>} Maps skills to their base ability, including custom skills */
    skillBases = $derived({
        athletics: "str",
        acrobatics: "dex",
        sleightOfHand: "dex",
        stealth: "dex",
        arcana: "int",
        history: "int",
        investigation: "int",
        nature: "int",
        religion: "int",
        animalHandling: "wis",
        insight: "wis",
        medicine: "wis",
        perception: "wis",
        survival: "wis",
        deception: "chr",
        intimidation: "chr",
        performance: "chr",
        persuasion: "chr",
        ...Object.fromEntries(Object.values(this.advancements).map(
            advancement => Object.entries(advancement?.proficiencies?.skills?.create || {})
        ).flat())
    })

    /** @type {object{string: 0|0.5|1|2}} Proficiency multiplier for applicable skills */
    proficiencies = $derived.by(() => {
        let output = {
            skills: {}
        }
        // make sure skills each have an entry
        Object.keys(this.skillBases).forEach(
            key => output.skills[key] = 0
        )
        // add from advancements
        for (let advancement of this.advancements) {
            for (let [tag, profs] of Object.entries(advancement.proficiencies || {})) {
                // make sure there's an entry
                output[tag] = output[tag] || {}
                // list of strings means set 1
                if (Array.isArray(profs)) {
                    profs.forEach(
                        // prof => output[tag][prof] = Math.max([
                        //     1, output[tag]?.[prof] || 0
                        // ])
                        prof => output[tag][prof] = Math.max(
                            1, output[tag][prof] || 0
                        )
                    )
                    continue
                } 
                // setting
                Object.keys(profs.set || {}).forEach(
                    prof => output[tag][prof] = Math.max(
                        profs.set[prof], output?.[tag]?.[prof] || 0
                    )
                )
                // addition
                Object.keys(profs.add || {}).forEach(
                    prof => output[tag][prof] = (output[tag]?.[prof] || 0) + profs.add[prof]
                )
            }
        }

        return output
    })

    /** @type {object{string: number}} Modifiers for abilities and skills, taking account of advancements and proficiencies */
    abilityModifiers = $derived(Object.fromEntries(
        Object.entries(this.abilities).map(
            ([key, value]) => [key, Math.floor(character.abilities[key] / 2) - 5
        ])
    ))
    skillModifiers = $derived(Object.fromEntries(
        Object.entries(this.skillBases).map(
            ([key, base]) => [key, this.abilityModifiers[base] + this.proficiency * this.proficiencies.skills[key]]
        )
    ))
}

var character = $state.raw();
export function setCharacter(id) {
    character = new Character(id)
}
export function getCharacter() {
    return character
}