<script lang="ts">
    import type { Screen } from '../types/Screen';

    type Props = {
        selectedScreen: Screen;
        onSelectScreen: (screen: Screen) => void;
    };

    let {
        selectedScreen,
        onSelectScreen
    }: Props = $props();
</script>

<nav class="app-navigation" aria-label="Primary">
    <button
        aria-pressed={selectedScreen === "activities"}
        onclick={() => onSelectScreen("activities")}>
        Activities
    </button>
    <button
        aria-pressed={selectedScreen === "guild"}
        onclick={() => onSelectScreen("guild")}>
        Guild
    </button>
    <button
        aria-pressed={selectedScreen === "quests"}
        onclick={() => onSelectScreen("quests")}>
        Quests
    </button>
</nav>

<style>
    .app-navigation {
        display: flex;
        background: var(--color-surface);
        border-top: 1px solid var(--color-border);
    }

    .app-navigation button {
        flex: 1;
        min-height: 3.5rem;
        padding: 0.75rem 0.5rem;
        border: 0;
        background: transparent;
        color: var(--color-text-muted);
        font: inherit;
        cursor: pointer;
    }

    .app-navigation button[aria-pressed="true"] {
        background: var(--color-surface-raised);
        color: var(--color-text);
        box-shadow: inset 0 3px 0 var(--color-accent);
    }
</style>