import { test, expect } from "vitest";
import { startQuest } from "./startQuest";
import { Adventurer } from "../adventurers/Adventurer";
import { QuestDefinition } from "./QuestDefinition";
import { PlayerState } from "../PlayerState";
import { AdventurerStats } from "../adventurers/AdventurerStats";
import { CapabilityDefinition } from "../adventurers/CapabilityDefinition";
import { calculateCapability } from "../adventurers/calculateCapability";
import type { CapabilityRequirementDefinition } from "./CapabilityRequirementDefinition";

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
})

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
})

test("startQuest_withMultipleAdventurers_storesAllParticipantIds",
    () => {
    // Arrange
    const {
        participants,
        questDefinition,
        capabilityDefinitions,
        playerState,
        currentTime
    } = setupArrange(2);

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
})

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
})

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
})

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
})




// Helper function to set up the Arrange phase for tests
function setupArrange(adventurers: number = 1): ArrangeObject {        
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
        capabilityRequirements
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