<script lang="ts">
    import { startWoodcutting } from '../domain/activities/woodcutting/startWoodcutting';
    import type { TreeDefinition }
        from '../domain/activities/woodcutting/TreeDefinition';
    import type { PlayerState } from '../domain/PlayerState';

    type Props = {
        treeDefinitions?: TreeDefinition[];
        playerState: PlayerState;
    };

    let {
        treeDefinitions = [],
        playerState
    }: Props = $props();

    let activeTreeDefinition = $derived(
        treeDefinitions.find(td =>
        td.id === playerState.activeWoodcuttingAction?.treeDefinitionId
    ));
</script>

<h1>Activities</h1>
<h2>Woodcutting</h2>
    {#each treeDefinitions as treeDefinition}
        <h3>{treeDefinition.name}</h3>
        <button onclick={() =>
            startWoodcutting(
                playerState,
                treeDefinition
            )}
            disabled={
                playerState.activeWoodcuttingAction?.treeDefinitionId
                    === treeDefinition.id
            }
        >
            Start Cutting
        </button>
    {/each}
    {#if activeTreeDefinition}
        <h3>Cutting {activeTreeDefinition.name}</h3>
    {/if}