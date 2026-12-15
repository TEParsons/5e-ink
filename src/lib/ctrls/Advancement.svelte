<script>
    import { Buffs, Proficiencies, SkillProficiencies, Pools, Spellslots } from "./advancementSections";
    import Trait from "./Trait.svelte";
    import Action from "./Action.svelte";
    import Attack from "./Attack.svelte";
    import Buff from "./Buff.svelte";
    import { Card } from "@svelte/einkui/card";
    import { Button } from "@svelte/einkui/button";
    import { Array, ArrayItem } from "@svelte/einkui/array"

    let {
        title=undefined,
        advancement=$bindable()
    } = $props()
</script>

<Card>
    {#if title}
        <h4>{title}</h4>
    {/if}
    <Array
        edgeless
        comfy
    >
        <ArrayItem>
            <div class=section>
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
                <h4>Spellslots</h4>
                
                {#if advancement?.casting?.spellslots}
                    <Spellslots 
                        bind:spellslots={advancement.casting.spellslots}
                    />
                {:else}
                    <Button 
                        label="+ Add spellslots"
                        onclick={evt => {
                            if (!("casting" in advancement)) {
                                advancement.casting = {}
                            }
                            advancement.casting.spellslots = {}
                        }}
                        small
                    />
                {/if}
            </div>
        </ArrayItem>

        <ArrayItem>
            <div class=section>
                <h4>Traits</h4>
                {#each Object.entries(advancement?.traits || []) as [i, trait]}
                    <Trait 
                        bind:trait={advancement.traits[i]}
                        remove={evt => delete advancement.traits[i]}
                    />
                {/each}
                <Button 
                    label="+ Add trait"
                    onclick={evt => {
                        if (!advancement.traits) {
                            advancement.traits = []
                        }
                        advancement.traits.push({})
                    }}
                    small
                />
            </div>
        </ArrayItem>

        <ArrayItem>
            <div class=section>
                <h4>Actions</h4>
                {#each Object.entries(advancement?.actions || []) as [i, action]}
                    <Action 
                        bind:action={advancement.actions[i]}
                        remove={evt => delete advancement.actions[i]}
                    />
                {/each}
                <Button 
                    label="+ Add action"
                    onclick={evt => {
                        if (!advancement.actions) {
                            advancement.actions = []
                        }
                        advancement.actions.push({})
                    }}
                    small
                />
            </div>
        </ArrayItem>
    </Array>
</Card>

<style>
    .section {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
</style>