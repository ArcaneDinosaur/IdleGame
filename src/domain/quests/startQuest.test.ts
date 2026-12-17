import { test, expect } from "vitest";
import { startQuest } from "./startQuest";
import { Adventurer } from "../adventurers/Adventurer";
import { QuestDefinition } from "./QuestDefinition";
import { PlayerState } from "../PlayerState";
import { AdventurerStats } from "../adventurers/AdventurerStats";
import { CapabilityDefinition } from "../adventurers/CapabilityDefinition";
import { calculateCapability } from "../adventurers/calculateCapability";
import type { CapabilityRequirementDefinition } from "./CapabilityRequirementDefinition";
import { ClaimableReward } from "./ClaimableReward";
import { ClaimableType } from "./ClaimableType";
import { act } from "@testing-library/svelte";

test("startQuest_whenQuestIsValid_createsActiveQuest", () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        currentTime
    } = setupArrange();

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Assert
    expect(playerState.activeQuests.length).toBe(1);
    expect(playerState.activeQuests[0].questDefinitionId).toBe(
        questDefinition.id);
    expect(playerState.activeQuests[0].adventurerIds).toContain(
        participants[0].id);
});

test("startQuest_whenAdventurerIsDuplicated_throwsError", () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        currentTime
    } = setupArrange();

    const dupedParticipants = 
        [participants[0],
         participants[0]]; // Duplicate adventurer

    // Act & Assert
    expect(() => startQuest(
        dupedParticipants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    )).toThrow(
        "Duplicate adventurer detected in the participants list.");
});

test("startQuest_withMultipleAdventurers_storesAllParticipantIds",
    () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        currentTime
    } = setupArrange({
        adventurers: 2
    });

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Assert
    expect(playerState.activeQuests.length).toBe(1);
    expect(playerState.activeQuests[0].adventurerIds)
        .toContain(participants[0].id);
    expect(playerState.activeQuests[0].adventurerIds)
        .toContain(participants[1].id);
});

test("startQuest_snapshotsParticipantCapabilities", () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        expectedCombat,
        currentTime
    } = setupArrange();

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Assert
    expect(playerState.activeQuests[0].capabilitySnapshots.length)
        .toBe(1);
    expect(playerState.activeQuests[0].capabilitySnapshots[0]
        .adventurerId).toBe(participants[0].id);
    expect(playerState.activeQuests[0].capabilitySnapshots[0]
        .capabilities["combat"]).toBe(expectedCombat);
});

test("startQuest_recordsStartedAt", () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        expectedCombat,
        currentTime
    } = setupArrange();

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Assert
    expect(playerState.activeQuests[0].startedAt).toBe(
        currentTime
    )
});

test("startQuest_recordsCompletesAtFromQuestDuration", () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        currentTime
    } = setupArrange();

    const expectedCompletesAt =
        currentTime + questDefinition.durationMs;

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Assert
    expect(playerState.activeQuests[0].completesAt).toBe(
        expectedCompletesAt
    );
});

test("startQuest_whenQuestHasClaimableRewards_snapshotsRewards", () => {
    // Arrange
    const reward = new ClaimableReward(
        "guild-supplies",
        10,
        ClaimableType.Resource
    );

    const {
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    } = setupArrange({
        // Supply [reward] through the existing test helper.
        claimableRewards: [reward]
    });

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Assert
    const activeQuest = playerState.activeQuests[0];

    // Prove the active quest has exactly one claimable reward.
    expect(
        activeQuest.claimableRewards
    ).toHaveLength(1);

    // Get the snapshotted reward.
    const claimableReward = activeQuest.claimableRewards[0];

    // Prove its id, amount, and type match `reward`.
    expect(
        claimableReward.id
    ).toBe(
        "guild-supplies"
    );

    expect(
        claimableReward.amount
    ).toBe(
        10
    );

    expect(
        claimableReward.type
    ).toBe(
        ClaimableType.Resource
    );
});

test("startQuest_whenClaimableRewardChangesAfterStart_preservesRewardSnapshot",
    () => {
    // Arrange
    const reward = new ClaimableReward(
        "guild-supplies",
        10,
        ClaimableType.Resource
    );

    const {
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    } = setupArrange({
        claimableRewards: [reward]
    });

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Change the authored reward's amount AFTER the quest has started.
    reward.amount = 20;

    // Assert
    const rewardSnapshot =
        playerState.activeQuests[0].claimableRewards[0];

    // Prove the active quest still contains the original
    // snapshotted amount of 10.
    expect(
        rewardSnapshot.amount
    ).toBe(10);
});

test("startQuest_whenQuestIsCreated_hasUnclaimedRewards", () => {
    // Arrange
    const {
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    } = setupArrange();

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Assert
    const activeQuest = playerState.activeQuests[0];

    // Prove rewards have not been claimed.
    expect(
        activeQuest.rewardsClaimed
    ).toBe(false);
});

test("startQuest_whenQuestStarts_assignsUniqueQuestInstanceId", () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        currentTime
    } = setupArrange();

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Assert
    const activeQuest = playerState.activeQuests[0];

    // Prove the quest instance has an ID.
    expect(
        activeQuest.id
    ).toBeDefined();
});

test("startQuest_whenSameQuestStartsTwice_assignsUniqueInstanceIds",
    () => {
    // Arrange
    const firstArrange = setupArrange();
    const secondArrange = setupArrange();

    // NEW:
    // Make both starts use the SAME QuestDefinition.

    // Act
    startQuest(
        firstArrange.participants,
        firstArrange.questDefinition,
        firstArrange.playerState,
        firstArrange.capabilityDefinitions,
        firstArrange.currentTime
    );

    startQuest(
        secondArrange.participants,
        // Use the same QuestDefinition as the first start.
        firstArrange.questDefinition,
        secondArrange.playerState,
        secondArrange.capabilityDefinitions,
        secondArrange.currentTime
    );

    // Assert
    const firstQuest =
        firstArrange.playerState.activeQuests[0];

    const secondQuest =
        secondArrange.playerState.activeQuests[0];

    // Prove both runs refer to the same authored quest definition.
    expect(
        firstQuest.questDefinitionId
    ).toBe(
        secondQuest.questDefinitionId
    );

    // Prove the two quest runs have different instance IDs.
    expect(
        firstQuest.id
    ).not.toBe(
        secondQuest.id
    );
});

test("startQuest_whenStarted_snapshotsAdventurerExperienceReward", () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        currentTime
    } = setupArrange();

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    // Assert
    const activeQuest = playerState.activeQuests[0];

    // Verify the adventurer XP reward was snapshotted.
    expect(
        activeQuest.adventurerExperienceReward
    ).toBe(questDefinition.adventurerExperienceReward);
});

test("startQuest_whenExperienceRewardChangesAfterStart_preservesExperienceSnapshot", () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        currentTime
    } = setupArrange();

    // Act
    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    const activeQuest = playerState.activeQuests[0];

    const originalXpReward = activeQuest.adventurerExperienceReward;

    startQuest(
        participants,
        questDefinition,
        playerState,
        [capabilityDefinitions],
        currentTime
    )

    // Assert
    // TODO: Verify the active quest retained its original XP reward.
});





// Helper function to set up the Arrange phase for tests
function setupArrange({
    adventurers = 1,
    claimableRewards = []
}: SetupArrangeOptions = {}): ArrangeObject {        
    const participants = [];
    for (let i = 0; i < adventurers; i++) {
        const adventurerStats = new AdventurerStats(
            10, 20, 30, 40
        );
 
        const adventurer = new Adventurer(
            crypto.randomUUID(),
            adventurerStats);
        participants.push(adventurer);
    }

    const capabilityDefinitions = [
        new CapabilityDefinition(
            "combat",
            0.25,
            0,
            0.5,
            0.25
        )
    ];
    
    const expectedCombat = calculateCapability(
        participants[0].stats,
        capabilityDefinitions[0]
    );

    const questDurationMs = 300000; // 5 minutes in milliseconds
    const capabilityRequirements: CapabilityRequirementDefinition[] = []

    const questDefinition = new QuestDefinition(
        crypto.randomUUID(),
        questDurationMs,
        capabilityRequirements,
        claimableRewards,
        100
    );
    
    const playerState = new PlayerState();
        
    // 1. Construct specific date using components (Month is 0-indexed)
    const specificDate = new Date(2026, 10, 28, 14, 30, 0); // Nov 28, 2026, 14:30:00

    // 2. Get millisecond timestamp
    const currentTime = specificDate.getTime();

    return {
        participants,
        capabilityDefinitions,
        expectedCombat,
        questDefinition,
        playerState,
        currentTime,
        questDurationMs
    };
}

type ArrangeObject = {
    participants: Adventurer[];
    capabilityDefinitions: CapabilityDefinition[];
    expectedCombat: number;
    questDefinition: QuestDefinition;
    playerState: PlayerState;
    currentTime: number;
    questDurationMs: number;
}

type SetupArrangeOptions = {
    adventurers?: number;
    claimableRewards?: ClaimableReward[];
}