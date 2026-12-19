<script>
    import { Buffs, Proficiencies, SkillProficiencies, Pools, Spellslots } from "./advancementSections";
    import Trait from "./Trait.svelte";
    import Action from "./Action.svelte";
    import Attack from "./Attack.svelte";
    import Spell from "./Spell.svelte";
    import { Card } from "@svelte/einkui/card";
    import { Button } from "@svelte/einkui/button";
    import { Array, ArrayItem } from "@svelte/einkui/array"
    import { sentenceCase } from "text-case";

    let {
        title=undefined,
        advancement=$bindable()
    } = $props()
</script>

<Card>
    {#if typeof title === "string"}
        <h4>{title}</h4>
    {:else if title}
        {@render title()}
    {/if}
    <Array
        edgeless
        comfy
    >
        <ArrayItem>
            <div class=section>
                <h4>Buffs</h4>
                {#if advancement?.buffs}
                    <Buffs 
                        bind:buffs={advancement.buffs}
                    />
                {:else}
                    <Button 
                        label="+ Add buffs"
                        onclick={evt => advancement.buffs = {}}
                        small
                    />
                {/if}
            </div>
        </ArrayItem>

        <ArrayItem>
            <div class=section>
                <h4>Proficiencies</h4>
                {#if advancement?.proficiencies}
                    <Proficiencies 
                        bind:proficiencies={advancement.proficiencies}
                    />
                    {#if advancement?.proficiencies?.skills}
                        <SkillProficiencies 
                            bind:proficiencies={advancement.proficiencies.skills}
                        />
                    {:else}
                        <Button 
                            label="+ Add skill proficiencies"
                            onclick={evt => advancement.proficiencies.skills = {}}
                            small
                        />
                    {/if}
                {:else}
                    <Button 
                        label="+ Add proficiencies"
                        onclick={evt => advancement.proficiencies = {}}
                        small
                    />
                {/if}
            </div>
        </ArrayItem>

        <ArrayItem>
            <div class=section>
                <h4>Pools</h4>
                
                <Pools bind:pools={advancement.pools} />
            </div>
        </ArrayItem>

        <ArrayItem>
            <div class=section>
                
                {#if advancement.casting}
                    <h4>Spellslots</h4>
                    {#if advancement.casting.spellslots}
                        <Spellslots 
                            bind:spellslots={advancement.casting.spellslots}
                        />
                    {:else}
                        <Button 
                            label="+ Add spellslots"
                            onclick={evt => advancement.casting.spellslots = {}}
                            small
                        />
                    {/if}
                    <h4>Spells</h4>
                    {#each ["cantrips", "spells"] as key}
                        {#each Object.entries(advancement.casting[key] || []) as [i, value]}
                            <Spell
                                bind:spell={advancement.casting[key][i]}
                                remove={evt => delete advancement.casting[key][i]}
                                cantrip={key === "cantrips"}
                            />
                        {/each}
                        <Button 
                            label="+ Add {key.slice(0, -1)}"
                            onclick={evt => {
                                if (!advancement.casting[key]) {
                                    advancement.casting[key] = []
                                }
                                advancement.casting[key].push({})
                            }}
                            small
                        />
                    {/each}
                {:else}
                    <h4>Casting</h4>
                    <Button 
                        label="+ Add casting"
                        onclick={evt => advancement.casting = {}}
                    />
                {/if}
            </div>
        </ArrayItem>

        {#each ["traits", "attacks", "actions"] as key}
            <ArrayItem>
                <div class=section>
                    <h4>{sentenceCase(key)}</h4>
                    {#each Object.entries(advancement?.[key] || []) as [i, value]}
                        {#if key === "traits"}
                            <Trait
                                bind:trait={advancement.traits[i]}
                                remove={evt => delete advancement.traits[i]}
                            />
                        {/if}
                        {#if key === "attacks"}
                            <Attack
                                bind:attack={advancement.attacks[i]}
                                remove={evt => delete advancement.attacks[i]}
                            />
                        {/if}
                        {#if key === "actions"}
                            <Action
                                bind:action={advancement.actions[i]}
                                remove={evt => delete advancement.actions[i]}
                            />
                        {/if}
                        
                    {/each}
                    <Button 
                        label="+ Add {key.slice(0, -1)}"
                        onclick={evt => {
                            if (!advancement[key]) {
                                advancement[key] = []
                            }
                            advancement[key].push({})
                        }}
                        small
                    />
                </div>
            </ArrayItem>
        {/each}
    </Array>
</Card>

<style>
    .section {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
</style>