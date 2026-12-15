import { CachedObject } from "./cache";

// stores dynamic data on each character
export const cache = CachedObject("cache");
// stores the loaded profiles for all linked characters
let profiles = $state({})
export function getProfiles() {
    return profiles
}
// when linked characters change, loads their profiles
export const linkedCharacters = CachedObject("characters", (target) => {
    // iterate through not-yet-loaded characters
    for (let [id, value] of Object.entries(target).filter(([id, value]) => !(id in profiles))) {
        // try to load as a URL
        try {
            let url = new URL(value)
            // fetch JSON data
            fetch(url, { cache: "no-cache" }).catch(
                // try first to get from remove, but use cache if this fails
                err => {
                    return fetch(url, { cache: "force-cache" })
                }
            ).then(
                // parse to JSON
                resp => {
                    return resp.json()
                }
            ).then(
                // update profiles state
                resp => { profiles[id] = resp }
            )
        } catch {
            // if that fails, assume it's JSON data
            try {
                profiles[id] = JSON.parse(value)
            } catch {}
        }
    }
    // iterate through profiles for unlinked characters
    for (let id of Object.keys(profiles).filter(id => !(id in target))) {
        // delete them
        delete profiles[id]
    }
})


export class Character {

    // static stats

    details = $state({
        name: "Unnamed Character",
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
        organisations: {},
        allies: {},
        enemies: {}
    })
    scores = $state({
        str: 10,
        con: 10,
        dex: 10,
        int: 10,
        wis: 10,
        chr: 10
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
    static defaultCurrent = {
        damage: 0,
        hptemp: 0,
        deathsaves: 0,
        pools: {},
        hitdice: {},
        spellslots: {}
    }
    current = $state(Character.defaultCurrent)
    static defaultInventory = {
        currency: {
            platinum: 0,
            gold: 0,
            electrum: 0,
            silver: 0,
            copper: 0
        },
        items: []
    }
    inventory = $state(Character.defaultInventory)

    constructor(
        id
    ) {
        // store ID
        this.id = id
        // load stats if present
        if (id in profiles) {
            Object.assign(this.details, $state.snapshot(profiles[id].details))
            Object.assign(this.scores, $state.snapshot(profiles[id].scores))
            Object.assign(this.class, $state.snapshot(profiles[id].class))
            Object.assign(this.species, $state.snapshot(profiles[id].species))
            Object.assign(this.background, $state.snapshot(profiles[id].background))
            Object.assign(this.custom, $state.snapshot(profiles[id].custom))
        }
        // load current and inventory if present
        if (id in cache) {
            Object.assign(this.current, cache[id].current)
            if (cache[id].inventory) {
                Object.assign(this.inventory, cache[id].inventory)
            } else if (this.id in profiles) {
                Object.assign(this.inventory, $state.snapshot(profiles[this.id].inventory))
            }
        } else {
            // reset character to create a blank entry in cache
            this.reset()
        }
    }

    /**
     * Reset this character's dynamic stats to defaults
     */
    reset() {
        // clear entry in cache
        cache[this.id] = {}
        // restore defaults to dynamic attributes
        Object.assign(this.current, Character.defaultCurrent)
        Object.assign(this.inventory, Character.defaultInventory)
        // provide defaults for subfields of current based on static attributes
        Object.keys(this.pools).forEach(pool => this.current.pools[pool] = 0)
        Object.keys(this.class).forEach(cls => this.current.hitdice[cls] = 0)
        Object.keys(this.spellslots).forEach(lvl => this.current.spellslots[lvl] = 0)
        // restore inventory from static attributes
        if (this.id in profiles) {
            Object.assign(this.inventory, $state.snapshot(profiles[this.id].inventory))
        }
    }

    /**
     * Get this character as a JSON object or string
     * 
     * @argument {boolean} stringify Whether to convert to a string
     */
    getJSON(stringify=false) {
        let data = {
            details: $state.snapshot(this.details),
            scores: $state.snapshot(this.scores),
            class: $state.snapshot(this.class),
            species: $state.snapshot(this.species),
            background: $state.snapshot(this.background),
            custom: $state.snapshot(this.custom),
        }

        return stringify ? JSON.stringify(data, undefined, 4) : data
    }

    /**
     * Save the character's JSON profile to browser cache
     */
    saveJSON() {
        linkedCharacters[this.id] = this.getJSON(true)
    }

    /**
     * Download character to a JSON file
    */
    downloadJSON() {
        // get character as JSON
        let content = this.getJSON(true)
        // blobbify content
        let blob = new Blob([content], { type: "application/json" });
        let url = URL.createObjectURL(blob);
        // create temporary a element (this is dumb)
        let a = document.createElement('a');
        document.body.appendChild(a);
        // assign blob and filename
        a.href = url;
        a.download = `${this.id}.json`;
        // click the a element (again, very dumb)
        a.click();
        // remove the a element (i can't believe this is genuinely how this works)
        document.body.removeChild(a);
        // clear the blob
        URL.revokeObjectURL(url);
    }

    /**
     * Delete this character from 5e-Ink
     */
    delete() {
        // remove cache
        delete cache[this.id]
        // remove profile
        delete linkedCharacters[this.id]
        // reset current character
        if (character === this) {
            character = undefined
        }
    }

    /**
     * Convert live values (e.g. $wis) to their calculated value
     * 
     * @param {*} value Value to actualize
     * 
     * @returns {number} Calculated value
     */
    actualize(value) {
        // actualize all values in given objects
        if (Array.isArray(value)) {
            return value.map(
                subvalue => this.actualize(subvalue)
            )
        } else if (typeof value === "object") {
            return Object.fromEntries(
                Object.entries(value).map(
                    ([key, subvalue]) => [key, this.actualize(subvalue)] 
                )
            )
        }
        // return non-strings as-is
        if (typeof value !== "string") {
            return value
        }
        // get tag from value
        let [_, tag, subtag] = String(value).match(/\$([\w\d]+):?([\w\d]+)/)
        // return as-is if no tag found
        if (!tag) {
            return value
        }
        // is it an ability modifier?
        if (tag in this.abilities) {
            if (!subtag) {
                // no subtag means modifier
                return this.abilities[tag].modifier
            } else {
                return this.abilities[tag][subtag] || 0
            }
        }
        // is it a skill modifier?
        if (tag in this.skills) {
            if (!subtag) {
                // no subtag means modifier
                return this.skills[tag].modifier
            } else {
                return this.skills[tag][subtag] || 0
            }
        }
        // is it levels?
        if (tag === "lvl") {
            if (!subtag) {
                // no subtag = all classes
                return this.level
            } else {
                // subtag = specific class
                if (subtag in this.class) {
                    return this.class[subtag].levels?.length || 0
                } else {
                    return 0
                }
            }
        }
        
        return value
    }

    /**
     * Apply changes from a long rest
     */
    longRest() {
        // restore all HP
        this.current.damage = 0
        // restore all hitdice
        for (let cls in this.current.hitdice) {
            this.current.hitdice[cls] = 0
        }
        // restore all spell slots
        for (let lvl in this.current.spellslots) {
            this.current.spellslots[lvl] = 0
        }
        // restore any pools which refresh on a long rest
        for (let [index, pool] of Object.entries(this.pools)) {
            for (let [evt, amount] of Object.entries(pool.refresh || {})) {
                if (evt === "longrest" || evt === "shortrest") {
                    // * means restore all
                    if (amount === "*") {
                        this.current.pools[index] = 0
                    } 
                    // otherwise, restore as many as indicated
                    if (typeof amount === "number") {
                        this.current.pools[index] = Math.max(
                            this.current.pools[index] - amount,
                            0
                        )
                    }
                }
            }
        }
    }

    /**
     * Apply changes from a short rest (not done yet)
     */
    shortRest() {
        // TODO
    }

    /** @type {boolean} Is this character a spellcaster? */
    caster = $derived(
        Object.values(character?.class || {}).every(val => val.spellcasting)
    )

    /** @type {number} Total level, accounting for all classes */
    level = $derived(Object.values(this.class).reduce(
        (partial, val) => partial + Object.keys(val.levels).length,
        0
    ))

    /** @type {number} Proficiency modifier */
    proficiency = $derived(Math.floor((this.level - 1) / 4) + 2)

    /** @type {array<object>} Combined advancements from across all sources (species, subspecies, class, subclass, background and custom) */
    advancements = $derived([
        {
            ...this.species,
            source: "species"
        },
        {
            ...this.species.subtype,
            source: "subspecies"
        },
        {
            ...this.background,
            source: "background"
        },
        {
            ...this.custom,
            source: "custom"
        },
        ...Object.values(this.class).map(cls => Object.values(cls.levels)).flat().map(
            advancement => {return {
                ...advancement,
                source: "class"
            }}
        ),
        ...Object.values(this.class).map(cls => cls.subtype?.advancements).flat().map(
            advancement => {return {
                ...advancement,
                source: "subclass"
            }}
        ),
        ...this.inventory.items.filter(item => item?.equipped).map(
            item => {return {
                ...item?.grants,
                source: item.type
            }}
        )
    ].filter(advancement => advancement))

    /** @type {object{string: 0|0.5|1|2}} Proficiency multiplier for applicable skills */
    proficiencies = $derived.by(() => {
        let output = {
            skills: {},
            saves: {}
        }
        // make sure skills each have an entry
        Object.keys(this._skillBases).forEach(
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

    /** @type {object{string: number}} Ability scores, modifiers and saves (accounting for advancements via e.g. levelling) */
    _abilityScores = $derived.by(() => {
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
    abilities = $derived(Object.fromEntries(
        Object.entries(this._abilityScores).map(
            ([key, score]) => [key, {
                score: score,
                modifier: Math.floor(score / 2) - 5,
                save: this.proficiencies.saves[key] || 0
            }]
        )
    ))

    /** @type {object<string>} Skill proficiencies, base ability and modifiers (accounting custom skills and for advancements via e.g. levelling) */
    _skillBases = $derived({
        acrobatics: "dex",
        animalHandling: "wis",
        arcana: "int",
        athletics: "str",
        deception: "chr",
        history: "int",
        insight: "wis",
        intimidation: "chr",
        investigation: "int",
        medicine: "wis",
        nature: "int",
        perception: "wis",
        performance: "chr",
        persuasion: "chr",
        religion: "int",
        sleightOfHand: "dex",
        stealth: "dex",
        survival: "wis",
        ...Object.fromEntries(Object.values(this.advancements).map(
            advancement => Object.entries(advancement?.proficiencies?.skills?.create || {})
        ).flat())
    })
    skills = $derived(Object.fromEntries(
        Object.entries(this._skillBases).map(
            ([key, base]) => [key, {
                base: base,
                proficient: this.proficiencies.skills[key],
                modifier: this.abilities[base].modifier + this.proficiency * (this.proficiencies.skills[key] || 0)
            }]
        )
    ))

    /** @type {object} Pools for actions and traits with a limited number of uses */
    pools = $derived.by(() => {
        let output = {}
        // add from advancements
        for (let advancement of this.advancements) {
            for (let [key, pool] of Object.entries(advancement?.pools ||{})) {
                // make sure there's an entry
                if (!(key in output)) {
                    output[key] = {
                        index: key,
                        name: key,
                        description: "",
                        total: 0,
                        refresh: {}
                    }
                }
                // update name and description
                output[key].name = pool.name || output[key].name
                output[key].description = pool.description || output[key].description
                // addition
                output[key].total += this.actualize(pool.add) || 0
                // setting
                output[key].total = Math.max(
                    this.actualize(pool.set) || 0, output[key].total
                )
                // update refresh condition
                if (pool.refresh) {
                    Object.assign(
                        output[key].refresh, pool.refresh
                    )
                }
            }
        }

        return output
    })

    /** @type {array} Traits from all sources */
    traits = $derived(
        this.advancements.map(
            advancement => advancement.traits?.map?.(
                trait => {return {
                    ...trait,
                    source: advancement.source
                }}
            )
        ).flat().filter(item => item)
    )

    /** @type {array} All actions from across various sources */
    attacks = $derived(
        this.advancements.map(
            advancement => (advancement.attacks || []).map(
                attack => {return {
                    ...attack,
                    source: advancement.source
                }}
            )
        ).flat()
    )

    /** @type {array} All actions from across various sources */
    actions = $derived(
        this.advancements.map(
            advancement => [
                ...(advancement.actions || []).map(
                    action => {return {
                        ...action,
                        source: advancement.source
                    }}
                ),
                ...[
                    ...(advancement.casting?.cantrips || []),
                    ...(advancement.casting?.spells || [])
                ].map(
                    spell => {return {
                        ...spell,
                        source: "spell"
                    }}
                )
            ]
        ).flat()
    )

    /** @type {number} Armour class */
    ac = $derived.by(() => {
        let output = 0;
        // what armour are we wearing?
        let armour;
        for (let item of this.inventory.items) {
            if (item.type === "armour" && item.equipped) {
                armour = item
            }
        }
        // add ac from armour
        if (armour) {
            // get base ac
            output += armour.params.ac
            // add modifier according to category
            if (armour.params.type === "light" && this.proficiencies.armour.light) {
                output += this.abilities.dex.modifier
            }
            if (armour.params.type === "medium" && this.proficiencies.armour.medium) {
                output += Math.min(this.abilities.dex.modifier, 2)
            }
            // do we have any bonus?
            if (armour.params.bonus) {
                output += armour.params.bonus
            }
        } else {
            // unarmoured
            output += 10
            // add modifier according to class
            if ("barbarian" in this.class) {
                output += this.abilities.con.modifier
            }
            if ("monk" in this.class) {
                output += this.abilities.wis.modifier
            }
        }
        // do we have a shield?
        let shield;
        for (let item of this.inventory.items) {
            if (item.type === "shield" && item.equipped) {
                shield = item
            }
        }
        // add ac from shield
        if (shield) {
            output += 2
        }
        
        return output
    })

    /** @type {object} Various movement speeds (walk, climb, fly, etc.) */
    movement = $derived.by(() => {
        let output = {}

        for (let advancement of this.advancements) {
            // look for buffs to movement
            for (let key of Object.keys(advancement.buffs?.movement || {})) {
                // make sure key exists
                output[key] = output[key] || 0
                // do any addition
                output[key] += advancement.buffs?.movement?.[key]?.add || 0
                // do any subtraction
                output[key] -= advancement.buffs?.movement?.[key]?.sub || 0
                // do any setting
                output[key] = Math.max(advancement.buffs?.movement?.[key]?.set || output[key])
            }
        }

        return output
    })

    /** @type {number} Max health */
    maxhealth = $derived.by(() => {
        // start at con * lvl
        let output = this.abilities.con.modifier * this.level
        // add from each advancement
        for (let advancement of this.advancements) {
            // do any addition
            output += advancement.buffs?.maxhealth?.add || 0
            // do any setting
            output = Math.max(advancement.buffs?.maxhealth?.set || output)
            // do any perlevel addition
            output += (advancement.buffs?.maxhealth?.perlevel || 0) * this.level
        }

        return output
    })

    /** @type {object} Total spellslots for each level */
    spellslots = $derived.by(() => {
        let output = {}
        // get from advancements
        for (let advancement of this.advancements) {
            for (let [level, slots] of Object.entries(advancement.casting?.spellslots || {})) {
                output[level] = (output[level] || 0) + slots
            }
        }

        return output
    })

    /** @type {object} All spells from all sources */
    spells = $derived.by(() => {
        let output = {}
        // get from advancements
        for (let advancement of this.advancements) {
            for (let spell of [
                ...(advancement.casting?.cantrips || []),
                ...(advancement.casting?.spells || [])
            ]) {
                // make sure there's an entry
                output[spell.level] = output[spell.level] || []
                // add spell
                output[spell.level].push(spell)
            }
        }

        return output
    })
}

var character = $state.raw();
export function setCharacter(id) {
    console.info("Setting character:", id)
    character = new Character(id)
}
export function getCharacter() {
    return character
}