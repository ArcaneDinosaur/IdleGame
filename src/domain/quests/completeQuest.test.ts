import { expect, test } from "vitest";
import { Adventurer } from "../adventurers/Adventurer";
import { AdventurerStats } from "../adventurers/AdventurerStats";
import { CapabilityDefinition } from "../adventurers/CapabilityDefinition";
import { PlayerState } from "../PlayerState";
import { QuestDefinition } from "./QuestDefinition";
import { startQuest } from "./startQuest";
import { completeQuest } from "./completeQuest";
import type { QuestInstance } from "./QuestInstance";
import { CapabilityRequirementDefinition } from "./CapabilityRequirementDefinition";
import { calculateCapability } from "../adventurers/calculateCapability";
import { QuestOutcome } from "./QuestOutcome";
import type { ClaimableReward } from "./ClaimableReward";
import type { LevelMilestoneDefinition } from "../adventurers/LevelMilestoneDefinition";
import { AdventurerProgressionDefinition } from "../adventurers/AdventurerProgressionDefinition";

test("completeQuest_whenQuestIsNotReady_throwsError", () => {
    // Arrange
    const {
        playerState,
        activeQuest
    } = setupArrange(1);

    const earlyCompletionTime = activeQuest.completesAt - 1;

    const progression = new AdventurerProgressionDefinition([]);

    // Act & Assert
    expect(() => completeQuest(
        playerState,
        activeQuest,
        earlyCompletionTime,
        progression
    )).toThrow(
        "Quest cannot be completed before its completion time."
    );

})

test("completeQuest_whenQuestIsNotActive_throwsError", () => {
    // Arrange  
    const {
        playerState,
        activeQuest
    } = setupArrange(1);

    playerState.activeQuests.pop();

    const completionTime = activeQuest.completesAt + 1;

    const progression = new AdventurerProgressionDefinition([]);

    expect(playerState.activeQuests.length).toBe(0);

    // Act & Assert
    expect(() =>
        completeQuest(
            playerState,
            activeQuest,
            completionTime,
            progression
        )).toThrow(
            "Quest is not in the list of active quests"
        );
})

test("completeQuest_whenQuestIsReady_movesQuestToCompleted", () => {
    // Arrange
    const {
        playerState,
        activeQuest
    } = setupArrange(1);

    const completionTime = activeQuest.completesAt + 1;
    const progression = new AdventurerProgressionDefinition([]);

    // Act
    completeQuest(
        playerState,
        activeQuest,
        completionTime,
        progression
    );

    // Assert
    expect(playerState.activeQuests.length).toBe(0);
    expect(playerState.completedQuests.length).toBe(1);
    expect(playerState.completedQuests).toContain(
        activeQuest);
})

test("completeQuest_whenCapabilityRequirementIsMet_setsOutcomeToSuccess", () => {
    // Arrange
    const numberOfAdventurers = 1;
    const adventurerStats = new AdventurerStats(10, 20, 30, 40);
    const capabilityDefinition = new CapabilityDefinition(
            "combat",
            0.25,
            0,
            0.5,
            0.25
        );

    const expectedCombat = calculateCapability(
        adventurerStats,
        capabilityDefinition
    );

    const combatRequirement = new CapabilityRequirementDefinition(
        "combat",
        expectedCombat
    );

    const {
        playerState,
        activeQuest
    } = setupArrange(
            numberOfAdventurers,
            adventurerStats,
            capabilityDefinition,
            [combatRequirement]
        );

    // Act
    const currentTime = activeQuest.completesAt + 1;
    const progression = new AdventurerProgressionDefinition([]);

    completeQuest(
        playerState,
        activeQuest,
        currentTime,
        progression
    )

    // Assert
    expect(playerState.completedQuests[0].questOutcome).toBe(QuestOutcome.Success);
})

test ("completeQuest_whenCapabilityRequirementIsNotMet_setsOutcomeToFailure", () => {
    // Arrange
    const numberOfAdventurers = 1;
    const adventurerStats = new AdventurerStats(10, 20, 30, 40);
    const capabilityDefinition = new CapabilityDefinition(
            "combat",
            0.25,
            0,
            0.5,
            0.25
        );

    const expectedCombat = calculateCapability(
        adventurerStats,
        capabilityDefinition
    );

    const requiredCombat = expectedCombat + 1;
    const combatRequirement = new CapabilityRequirementDefinition(
        "combat",
        requiredCombat
    );

    const {
        playerState,
        activeQuest
    } = setupArrange(
        numberOfAdventurers,
        adventurerStats,
        capabilityDefinition,
        [combatRequirement]
    );

    // Act
    const currentTime = activeQuest.completesAt + 1;
    const progression = new AdventurerProgressionDefinition([]);

    completeQuest(
        playerState,
        activeQuest,
        currentTime,
        progression
    )

    // Assert
    expect(playerState.completedQuests[0].questOutcome).toBe(QuestOutcome.Failure);
});

test("completeQuest_whenQuestSucceeds_awardsExperienceToParticipant", () => {
    // Arrange
    const {
        playerState,
        activeQuest
    } = setupArrange(
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        50
    );

    // Act
    const adventurer = playerState.adventurers[0];
    const totalXp = adventurer.totalExperience;
    const currentTime = activeQuest.completesAt + 1;
    const progression = new AdventurerProgressionDefinition([]);

    completeQuest(
        playerState,
        activeQuest,
        currentTime,
        progression
    )

    // Assert
    expect(
        adventurer.totalExperience
    ).toBe(totalXp + 50);
});






// Helper function to set up the Arrange phase for tests
function setupArrange(
    adventurers: number = 1,
    adventurerStats: AdventurerStats =
        new AdventurerStats(
            10,
            20,
            30,
            40
        ),
    capabilityDefinition: CapabilityDefinition =
        new CapabilityDefinition(
            "combat",
            0.25,
            0,
            0.5,
            0.25
        ),
    capabilityRequirements: CapabilityRequirementDefinition[] = [],
    claimableRewards: ClaimableReward[] = [],
    adventurerExperienceReward: number = 0
): ArrangeObject {        
    const participants = [];
    for (let i = 0; i < adventurers; i++) { 
        const adventurer = new Adventurer(
            crypto.randomUUID(),
            adventurerStats);
        participants.push(adventurer);
    }

    const capabilityDefinitions = [capabilityDefinition];

    const questDurationMs = 300000; // 5 minutes in milliseconds

    const questDefinition = new QuestDefinition(
        crypto.randomUUID(),
        questDurationMs,
        capabilityRequirements,
        claimableRewards,
        adventurerExperienceReward
    );
    
    const playerState = new PlayerState();
    playerState.adventurers = participants;
        
    // 1. Construct specific date using components (Month is 0-indexed)
    const specificDate = new Date(2026, 10, 28, 14, 30, 0); // Nov 28, 2026, 14:30:00

    // 2. Get millisecond timestamp
    const currentTime = specificDate.getTime();
    
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    const activeQuest = playerState.activeQuests[0];

    return {
        participants,
        capabilityDefinitions,
        questDefinition,
        playerState,
        currentTime,
        questDurationMs,
        activeQuest
    };
}

type ArrangeObject = {
    participants: Adventurer[];
    capabilityDefinitions: CapabilityDefinition[];
    questDefinition: QuestDefinition;
    playerState: PlayerState;
    currentTime: number;
    questDurationMs: number;
    activeQuest: QuestInstance;
}