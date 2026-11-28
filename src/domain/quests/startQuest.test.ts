import { test, expect } from "vitest";
import { startQuest } from "./startQuest";
import { Adventurer } from "../adventurers/Adventurer";
import { QuestDefinition } from "./QuestDefinition";
import { PlayerState } from "../PlayerState";
import { AdventurerStats } from "../adventurers/AdventurerStats";
import { CapabilityDefinition } from "../adventurers/CapabilityDefinition";
import { calculateCapability } from "../adventurers/calculateCapability";

test("startQuest_whenQuestIsValid_createsActiveQuest", () => {
    // Arrange
    const adventurerStats = new AdventurerStats(10, 10, 10, 10);
    const adventurer = new Adventurer(
        crypto.randomUUID(),
        adventurerStats);

    const capabilityDefinitions = [
        new CapabilityDefinition(
            "combat",
            0.25,
            0,
            0.5,
            0.25
        )
    ];

    const questDefinition = new QuestDefinition(crypto.randomUUID());
    
    const playerState = new PlayerState();

    // Act
    startQuest(
        [adventurer],
        questDefinition,
        playerState,
        capabilityDefinitions
    );

    // Assert
    expect(playerState.activeQuests.length).toBe(1);
    expect(playerState.activeQuests[0].questDefinitionId).toBe(
        questDefinition.id);
    expect(playerState.activeQuests[0].adventurerIds).toContain(
        adventurer.id);

})

test("startQuest_whenAdventurerIsDuplicated_throwsError", () => {
    // Arrange
    const adventurerStats = new AdventurerStats(10, 10, 10, 10);
    const adventurer = new Adventurer(
        crypto.randomUUID(),
        adventurerStats);

    const capabilityDefinitions = [
        new CapabilityDefinition(
            "combat",
            0.25,
            0,
            0.5,
            0.25
        )
    ];
    
    const questDefinition = new QuestDefinition(crypto.randomUUID());
    
    const playerState = new PlayerState();

    const participants = 
        [adventurer, adventurer]; // Duplicate adventurer

    // Act & Assert
    expect(() => startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions)).toThrow(
            "Duplicate adventurer detected in the participants list.");
})

test("startQuest_withMultipleAdventurers_storesAllParticipantIds",
    () => {
        // Arrange
        const adventurerStats1 = new AdventurerStats(10, 10, 10, 10);
        const adventurerStats2 = new AdventurerStats(10, 10, 10, 10);
        
        const adventurer1 = new Adventurer(
            crypto.randomUUID(),
            adventurerStats1);
        const adventurer2 = new Adventurer(
            crypto.randomUUID(),
            adventurerStats2);

        const capabilityDefinitions = [
            new CapabilityDefinition(
                "combat",
                0.25,
                0,
                0.5,
                0.25
            )
        ];
        
        const questDefinition = new QuestDefinition(
            crypto.randomUUID());
        
        const playerState = new PlayerState();

        const participants = 
            [adventurer1, adventurer2];

        // Act
        startQuest(
            participants,
            questDefinition,
            playerState,
            capabilityDefinitions
        );

        // Assert
        expect(playerState.activeQuests.length).toBe(1);
        expect(playerState.activeQuests[0].adventurerIds).toContain(
            adventurer1.id);
        expect(playerState.activeQuests[0].adventurerIds).toContain(
            adventurer2.id);
})

test("startQuest_snapshotsParticipantCapabilities", () => {
    // Arrange
    const adventurerStats = new AdventurerStats(10, 20, 30, 40);
    const adventurer = new Adventurer(
        crypto.randomUUID(),
        adventurerStats);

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
        adventurerStats,
        capabilityDefinitions[0]
    );

    const questDefinition = new QuestDefinition(
        crypto.randomUUID());
    
    const playerState = new PlayerState();

    // Act
    startQuest(
        [adventurer],
        questDefinition,
        playerState,
        capabilityDefinitions
    );

    // Assert
    expect(playerState.activeQuests[0].capabilitySnapshots.length)
        .toBe(1);
    expect(playerState.activeQuests[0].capabilitySnapshots[0]
        .adventurerId).toBe(adventurer.id);
    expect(playerState.activeQuests[0].capabilitySnapshots[0]
        .capabilities["combat"]).toBe(expectedCombat);
})