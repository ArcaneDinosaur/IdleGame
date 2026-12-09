<script lang="ts">
    import { startWoodcutting }
        from '../domain/activities/woodcutting/startWoodcutting';
    import type { TreeDefinition }
        from '../domain/activities/woodcutting/TreeDefinition';
    import type { WoodcuttingAction }
        from '../domain/activities/woodcutting/WoodcuttingAction';
    import type { WoodcuttingLocationDefinition }
        from '../domain/activities/woodcutting/WoodcuttingLocationDefinition';
    import type { PlayerState } from '../domain/PlayerState';

    type Props = {
        treeDefinitions?: TreeDefinition[];
        woodcuttingLocationDefinitions?:
            WoodcuttingLocationDefinition[];
        playerState: PlayerState;
        selectedWoodcuttingLocationId: string | undefined;
        selectedWoodcuttingTreeId: string | undefined;
        onSelectWoodcuttingLocation: (locationId: string) => void;
        onSelectWoodcuttingTree: (treeId: string) => void;
    };

    let {
        treeDefinitions = [],
        woodcuttingLocationDefinitions = [],
        playerState,
        selectedWoodcuttingLocationId,
        selectedWoodcuttingTreeId,
        onSelectWoodcuttingLocation,
        onSelectWoodcuttingTree
    }: Props = $props();

    let activeWoodcuttingAction: WoodcuttingAction | undefined =
        $state(undefined);

    $effect(() => {
        activeWoodcuttingAction =
            playerState.activeWoodcuttingAction;
    });

    let selectedTreeDefinition = $derived(
        treeDefinitions.find(td =>
            td.id === selectedWoodcuttingTreeId
    ));

    let activeTreeDefinition = $derived(
        treeDefinitions.find(td =>
        td.id === activeWoodcuttingAction?.treeDefinitionId
    ));

    let visibleTreeDefinitions = $derived(
        treeDefinitions.filter(td =>
            td.locationId === selectedWoodcuttingLocationId
        )
    );
</script>

<h1>Activities</h1>
<h2>Woodcutting</h2>
    {#each woodcuttingLocationDefinitions as woodcuttingLocationDefinition}
        <button onclick={() => {
            onSelectWoodcuttingLocation(
                woodcuttingLocationDefinition.id
            );
        }}>
            {woodcuttingLocationDefinition.name}
        </button>
    {/each}
    {#each visibleTreeDefinitions as treeDefinition}
        <button onclick={() => {
            onSelectWoodcuttingTree(
                treeDefinition.id
            );
        }}
        disabled={playerState.woodcuttingLevel < treeDefinition.requiredWoodcuttingLevel}
        >
            {treeDefinition.name}
        </button>
    {/each}
    {#if selectedTreeDefinition}
        <button
            onclick={() => {
                startWoodcutting(
                    playerState,
                    selectedTreeDefinition
                );
                
                activeWoodcuttingAction = playerState.activeWoodcuttingAction;
            }}
            disabled={
                activeWoodcuttingAction?.treeDefinitionId ===
                    selectedTreeDefinition.id
            }>Cut Tree</button>
    {/if}
    {#if activeTreeDefinition}
        <h3>Cutting {activeTreeDefinition.name}</h3>
    {/if}