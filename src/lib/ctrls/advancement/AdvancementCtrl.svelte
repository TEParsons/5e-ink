<script>
    import { Buffs, Proficiencies, SkillProficiencies } from "./sections";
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
    </Array>
</Card>

<style>
    .section {
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }
</style>