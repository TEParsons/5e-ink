<script>
    import { Chips } from "@svelte/einkui/chips";
    import { Button, RadioButton } from "@svelte/einkui/button";
    import { Dialog, DialogButton } from "@svelte/einkui/dialog";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { sentenceCase } from "text-case";
    
    let {
        proficiencies=$bindable()
    } = $props()

    let temp = $state.raw()
    let show = $state({
        addSkillDlg: false
    })
</script>

<h4>Skill proficiencies</h4>
<Chips 
    bind:value={proficiencies.add}
    label="Advance"
    options={[
        "athletics", 
        "acrobatics", 
        "sleightOfHand", 
        "stealth", 
        "arcana", 
        "history", 
        "investigation", 
        "nature", 
        "religion", 
        "animalHandling", 
        "insight", 
        "medicine", 
        "perception", 
        "survival", 
        "deception", 
        "intimidation", 
        "performance", 
        "persuasion"
    ]}
    unique
/>
Set
{#each Object.keys(proficiencies.set || {}) as skill}
        <Checkbox 
            bind:checked={proficiencies.set[skill]}
            label={sentenceCase(skill)}
            half
            double
            round
        />
{/each}
<Button 
    icon="＋"
    onclick={evt => show.addSkillDlg = true}
    primary
    small
/>

<Dialog
    title="Set skill proficiency"
    bind:shown={show.addSkillDlg}
    onopen={evt => temp = undefined}
>
    <div class=dialog-content>
        {#each [
            "athletics", 
            "acrobatics", 
            "sleightOfHand", 
            "stealth", 
            "arcana", 
            "history", 
            "investigation", 
            "nature", 
            "religion", 
            "animalHandling", 
            "insight", 
            "medicine", 
            "perception", 
            "survival", 
            "deception", 
            "intimidation", 
            "performance", 
            "persuasion"
        ] as option}
            <RadioButton 
                bind:selection={temp}
                value={option}
                label={option}
                stretch
                comfy
            />
        {/each}
    </div>

    {#snippet buttons()}
        <DialogButton 
            action=OK 
            onclick={evt => {
                if (!proficiencies.set) {
                    proficiencies.set = {}
                }
                proficiencies.set[temp] = 1
            }}
            disabled={!temp}
        />
        <DialogButton action=CANCEL />
    {/snippet}
</Dialog>

<style>
    .dialog-content {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
</style>