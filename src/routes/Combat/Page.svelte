<script>
    import { getContext } from "svelte";
    import { getAdvancements, sourceIcons } from "$lib/utils.js";
    import HealthCtrl from "./HealthCtrl.svelte";
    import ArmourCtrl from "./ArmourCtrl.svelte";
    import MovementCtrl from "./MovementCtrl.svelte";
    import InitiativeCtrl from "./InitiativeCtrl.svelte";
    import ActionCtrl from "./ActionCtrl.svelte";
    import { TraitView, SpellView, ActionView, AttackView, ItemView } from "$lib/views";
    import { Array, ArrayItem } from "@svelte/einkui/array";
    import { Checkbox } from "@svelte/einkui/checkbox";
    import { Icon } from "@svelte/einkui/icon";
    import { Label } from "@svelte/einkui/label";
    import { Card } from "@svelte/einkui/card";

    let stats = getContext("stats");

    let options = $state({
        showSpells: false
    })
</script>

{#snippet actions(label, time)}
    <Array
        label="### {label}"
        flush
    >
        <!-- from items -->
        {#each Object.entries(stats.inventory.items) as [i, item]}
            {#if item.equipped}
                <!-- consumables -->
                {#if item.type === "consumable" && item.params?.time?.type === time }
                    <ArrayItem>
                        <ActionCtrl
                            bind:action={stats.inventory.items[i]}
                            icon={sourceIcons.consumable}
                        >
                            <ItemView 
                                bind:item={stats.inventory.items[i]}
                            />
                        </ActionCtrl>
                    </ArrayItem>
                {/if}
            {/if}
        {/each}

        <!-- from advancements -->
        {#each Object.entries(getAdvancements(stats, false)) as [source, advancements]}
            {#each advancements as advancement}

                <!-- attacks -->
                {#each Object.entries(advancement.attacks || []) as [i, attack]}
                    {#if attack.time.type === time}
                        <ArrayItem>
                            <ActionCtrl
                                bind:action={advancement.attacks[i]}
                                icon={sourceIcons.weapon}
                            >
                                <AttackView 
                                    bind:attack={advancement.attacks[i]}
                                />
                            </ActionCtrl>
                        </ArrayItem>
                    {/if}
                {/each}
                
                <!-- actions -->
                {#each Object.entries(advancement.actions || []) as [i, action]}
                    {#if action.time.type === time}
                        <ArrayItem>
                            <ActionCtrl
                                bind:action={advancement.actions[i]}
                                icon={sourceIcons[source]}
                            >
                                <ActionView 
                                    bind:action={advancement.actions[i]}
                                />
                            </ActionCtrl>
                        </ArrayItem>
                    {/if}
                {/each}
                
                {#if options.showSpells}
                    <!-- cantrips -->
                    {#each Object.entries(advancement.casting?.cantrips || []) as [i, cantrip]}
                        {#if cantrip.time.type === time}
                            <ArrayItem>
                                <ActionCtrl
                                    bind:action={advancement.casting.cantrips[i]}
                                    icon={sourceIcons.spell}
                                >
                                    <SpellView 
                                        bind:spell={advancement.casting.cantrips[i]}
                                    />
                                </ActionCtrl>
                            </ArrayItem>
                        {/if}
                    {/each}

                    <!-- spells -->
                    {#each Object.entries(advancement.casting?.spells || []) as [i, spell]}
                        {#if spell.time.type === time}
                            <ArrayItem>
                                <ActionCtrl
                                    bind:action={advancement.casting.spells[i]}
                                    icon={sourceIcons.spell}
                                >
                                    <SpellView 
                                        bind:spell={advancement.casting.spells[i]}
                                    />
                                </ActionCtrl>
                            </ArrayItem>
                        {/if}
                    {/each}
                {/if}
            {/each}
        {/each}
    </Array>
{/snippet}

<div class=page>
    <div class=stats>
        <Card
            center
            comfy
        >
            {#snippet header()}
                <Label 
                    value="Armour"
                />
            {/snippet}
            <ArmourCtrl />
        </Card>
        <Card
            center
            comfy
        >
            {#snippet header()}
                <Label 
                    value="Initiative"
                />
            {/snippet}
            <InitiativeCtrl />
        </Card>
        <Card
            center
            comfy
        >
            {#snippet header()}
                <Label 
                    value="Movement"
                />
            {/snippet}
            <MovementCtrl />
        </Card>
    </div>
    
    <HealthCtrl />

    <Array
        label="### Traits"
        flush
    >
        {#each Object.entries(getAdvancements(stats, false)) as [source, advancements]}
            {#each advancements as advancement}
                {#each Object.entries(advancement.traits || []) as [i, trait]}
                    {#if trait?.tags?.includes("combat")}
                        <ArrayItem>
                            <ActionCtrl
                                bind:action={advancement.traits[i]}
                                icon={sourceIcons[source]}
                            >
                                <TraitView 
                                    bind:trait={advancement.traits[i]}
                                />
                            </ActionCtrl>
                        </ArrayItem>
                    {/if}
                {/each}
            {/each}
        {/each}
    </Array>
    
    {#key options.showSpells}
        {@render actions("Actions", "action")}

        {@render actions("Bonus Actions", "bonusaction")}

        {@render actions("Reactions", "reaction")}
    {/key}

    <div class=ctrls>
        <Checkbox 
            label="Show spells?"
            bind:checked={options.showSpells}
            round
        />
    </div>
</div>

<style>
    .page {
        display: grid;
        margin: auto;
        max-width: 20cm;
        padding: 1rem;
    }

    .stats {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        justify-content: stretch;
        gap: 1rem;
    }

    .ctrls {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        margin: 1rem;
    }
</style>