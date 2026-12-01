<script>
  import { Adventurer } from "./domain/adventurers/Adventurer";
  import { AdventurerStats } from "./domain/adventurers/AdventurerStats";
  import { CapabilityDefinition } from "./domain/adventurers/CapabilityDefinition";
  import { calculateCapability } from "./domain/adventurers/calculateCapability";
  import { CapabilityRequirementDefinition } from "./domain/quests/CapabilityRequirementDefinition";
  import { QuestDefinition } from "./domain/quests/QuestDefinition";
  import { PlayerState } from "./domain/PlayerState";
  import { startQuest } from "./domain/quests/startQuest";
  import { completeQuest } from "./domain/quests/completeQuest";
  import { QuestOutcome } from "./domain/quests/QuestOutcome";

  const adventurerStats = new AdventurerStats(10, 20, 30, 40);
  const adventurer = new Adventurer(
    crypto.randomUUID(),
    adventurerStats
  );

  const capabilityDefinition = new CapabilityDefinition(
    "combat",
    0.25,
    0,
    0.5,
    0.25
  );

  const partyCombat = calculateCapability(
    adventurerStats,
    capabilityDefinition
  );

  const combatRequirement = new CapabilityRequirementDefinition(
    "combat",
    partyCombat
  );

  const questDefinition = new QuestDefinition(
    crypto.randomUUID(),
    5000,
    [combatRequirement]
  );

  const playerState = new PlayerState();
  const startedAt = Date.now();

  startQuest(
    [adventurer],
    questDefinition,
    playerState,
    [capabilityDefinition],
    startedAt
  );

  const activeQuest = playerState.activeQuests[0];
  let visibleQuestOutcome = $state(activeQuest.questOutcome);

  function handleCompleteQuest() {
    const currentTime = activeQuest.completesAt + 1000;

    completeQuest(
      playerState,
      activeQuest,
      currentTime
    );

    visibleQuestOutcome = activeQuest.questOutcome;
  }

</script>

<h1>Quest Outcome Test</h1>
  <p>Party Combat: { partyCombat }</p>
  <p>Required Combat: { combatRequirement.requiredValue }</p>
  <button onclick={handleCompleteQuest}>Complete Quest</button>
  {#if visibleQuestOutcome === undefined}
    <p>"Outcome: Not complete"</p>
  {:else}
    <p>Outcome: { visibleQuestOutcome === QuestOutcome.Success ? "Success" : "Failure" }</p>
  {/if}