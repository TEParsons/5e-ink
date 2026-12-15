<script>
    import { Chips } from "@svelte/einkui/chips";
    import { Button } from "@svelte/einkui/button";
    
    let {
        proficiencies=$bindable()
    } = $props()
</script>

<h4>Proficiencies</h4>
<Chips 
    bind:value={proficiencies.armour}
    label="Armour"
    options={["light", "medium", "heavy"]}
    unique
/>
<Chips 
    bind:value={proficiencies.weapons}
    label="Weapons"
    options={["light", "medium", "heavy"]}
    unique
/>
<Chips 
    bind:value={proficiencies.saves}
    label="Saves"
    options={["str", "con", "dex", "int", "wis", "chr"]}
    unique
/>
<Chips 
    bind:value={proficiencies.tools}
    label="Tools"
    unique
/>
<Chips 
    bind:value={proficiencies.languages}
    label="Languages"
    unique
/>