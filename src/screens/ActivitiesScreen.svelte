<script lang="ts">
    import { startWoodcutting } from '../domain/activities/woodcutting/startWoodcutting';
    import type { TreeDefinition }
        from '../domain/activities/woodcutting/TreeDefinition';
    import type { PlayerState } from '../domain/PlayerState';

    type Props = {
        treeDefinitions: TreeDefinition[];
        playerState: PlayerState;
    };

    let {
        treeDefinitions,
        playerState
    }: Props = $props();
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
        >
            Start Cutting
        </button>
    {/each}