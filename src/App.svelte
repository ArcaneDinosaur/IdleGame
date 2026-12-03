<script>
    import ActivitiesScreen from './screens/ActivitiesScreen.svelte';
    import QuestsScreen from './screens/QuestsScreen.svelte';

    let selectedScreen = $state("activities");
</script>

{#if selectedScreen === "activities"}
    <ActivitiesScreen />
{:else if selectedScreen === "quests"}
    <QuestsScreen />
{/if}

<button onclick={() => selectedScreen = "quests"}>
    Quests
</button>
<button onclick={() => selectedScreen = "activities"}>
    Activities
</button>