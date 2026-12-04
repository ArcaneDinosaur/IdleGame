<script lang="ts">
    import ActivitiesScreen from './screens/ActivitiesScreen.svelte';
    import GuildScreen from './screens/GuildScreen.svelte';
    import QuestsScreen from './screens/QuestsScreen.svelte';

    type Screen = "activities" | "guild" | "quests";
    
    let selectedScreen: Screen = $state("activities");
</script>

{#if selectedScreen === "activities"}
    <ActivitiesScreen />
{:else if selectedScreen === "guild"}
    <GuildScreen />
{:else if selectedScreen === "quests"}
    <QuestsScreen />
{/if}

<button onclick={() => selectedScreen = "activities"}>
    Activities
</button>
<button onclick={() => selectedScreen = "guild"}>
    Guild
</button>
<button onclick={() => selectedScreen = "quests"}>
    Quests
</button>