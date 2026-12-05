<script lang="ts">
    import ActivitiesScreen from './screens/ActivitiesScreen.svelte';
    import GuildScreen from './screens/GuildScreen.svelte';
    import QuestsScreen from './screens/QuestsScreen.svelte';
    import AppNavigation from './components/AppNavigation.svelte';
    import type { Screen } from './types/Screen';
    
    let selectedScreen: Screen = $state("activities");
</script>

<div class="app-shell">
    <main class="app-content">
        {#if selectedScreen === "activities"}
            <ActivitiesScreen />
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
