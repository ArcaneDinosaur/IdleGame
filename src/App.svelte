<script lang="ts">
    import ActivitiesScreen from './screens/ActivitiesScreen.svelte';
    import GuildScreen from './screens/GuildScreen.svelte';
    import QuestsScreen from './screens/QuestsScreen.svelte';
    import AppNavigation from './components/AppNavigation.svelte';
    import type { Screen } from './types/Screen';
    import type { TreeDefinition } from './domain/activities/woodcutting/TreeDefinition';
    import type { WoodcuttingLocationDefinition }
        from './domain/activities/woodcutting/WoodcuttingLocationDefinition';
    import { PlayerState } from './domain/PlayerState';

    let selectedScreen: Screen = $state("activities");
    let selectedWoodcuttingLocationId: string | undefined =
        $state(undefined);
    let selectedWoodcuttingTreeId: string | undefined =
        $state(undefined);

    const treeDefinitions: TreeDefinition[] = [
        {
            id: "oak",
            name: "Oak",
            locationId: "forest",
            requiredWoodcuttingLevel: 1
        }
    ];
    const woodcuttingLocationDefinitions: WoodcuttingLocationDefinition[] = [
        {
            id: "forest",
            name: "Forest"
        }
    ];
    const playerState: PlayerState = $state(new PlayerState());
</script>

<div class="app-shell">
    <main class="app-content">
        {#if selectedScreen === "activities"}
            <ActivitiesScreen
                treeDefinitions={treeDefinitions}
                woodcuttingLocationDefinitions={woodcuttingLocationDefinitions}
                playerState={playerState}
                selectedWoodcuttingLocationId={selectedWoodcuttingLocationId}
                selectedWoodcuttingTreeId={selectedWoodcuttingTreeId}
                onSelectWoodcuttingLocation={
                    (locationId) =>
                        selectedWoodcuttingLocationId = locationId
                }
                onSelectWoodcuttingTree={
                    (treeId) =>
                        selectedWoodcuttingTreeId = treeId
                } />
        {:else if selectedScreen === "guild"}
            <GuildScreen />
        {:else if selectedScreen === "quests"}
            <QuestsScreen />
        {/if}
    </main>

    <AppNavigation
        selectedScreen={selectedScreen}
        onSelectScreen={(screen) => selectedScreen = screen}
    />
</div>

<style>
    .app-shell {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
    }

    .app-content {
        flex: 1;
        padding: 1rem;
        box-sizing: border-box;
    }
</style>
