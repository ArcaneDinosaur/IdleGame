<script>
  import { PlayerState } from "./domain/PlayerState";
  import { startWoodcutting }
    from "./domain/activities/woodcutting/startWoodcutting";
  import { TreeDefinition } from "./domain/activities/woodcutting/TreeDefinition";

  const playerState = new PlayerState();
  const treeDefinition = new TreeDefinition(
    "oak"
  );

  let activeWoodcuttingAction =
    $state(playerState.activeWoodcuttingAction);

  function handleStartWoodcutting() {
    const currentTime = Date.now();

    startWoodcutting(
      playerState,
      treeDefinition
    );

    activeWoodcuttingAction = playerState.activeWoodcuttingAction;
  }
</script>

<h1>Woodcutting</h1>
<p>Oak</p>
<button onclick={handleStartWoodcutting}>
  Start Woodcutting
</button>
<p>Current Activity: </p>
{#if activeWoodcuttingAction}
  <p>Tree: {activeWoodcuttingAction.treeDefinitionId}</p>
{:else}
  <p>None</p>
{/if}