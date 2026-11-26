import { test, expect } from "vitest";
import { startQuest } from "./startQuest";
import { Adventurer } from "../adventurers/Adventurer";
import { QuestDefinition } from "./QuestDefinition";
import { PlayerState } from "../PlayerState";
import { AdventurerStats } from "../adventurers/AdventurerStats";

test("startQuest_whenQuestIsValid_createsActiveQuest", () => {
    // Arrange
    const adventurerStats = new AdventurerStats(10, 10, 10, 10);
    const adventurer = new Adventurer(
        crypto.randomUUID(),
        adventurerStats);
    const questDefinition = new QuestDefinition(crypto.randomUUID());
    const playerState = new PlayerState();

    // Act
    startQuest([adventurer], questDefinition, playerState);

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
    const questDefinition = new QuestDefinition(crypto.randomUUID());
    const playerState = new PlayerState();

    const participants = 
        [adventurer, adventurer]; // Duplicate adventurer

    // Act & Assert
    expect(() => startQuest(
        participants, questDefinition, playerState)).toThrow(
            "Duplicate adventurer detected in the participants list.");
})

test("startQuest_withMultipleAdventurers_storesAllParticipantIds",
    () => {
        // Arrange
        const adventurerStats1 = new AdventurerStats(10, 10, 10, 10);
        const adventurerStats2 = new AdventurerStats(10, 10, 10, 10);
        const adventurer1 = new Adventurer(crypto.randomUUID());
        const adventurer2 = new Adventurer(crypto.randomUUID());
        const questDefinition = new QuestDefinition(crypto.randomUUID());
        const playerState = new PlayerState();

        const participants = 
            [adventurer1, adventurer2];

        // Act
        startQuest(participants, questDefinition, playerState);

        // Assert
        expect(playerState.activeQuests.length).toBe(1);
        expect(playerState.activeQuests[0].adventurerIds).toContain(
            adventurer1.id);
        expect(playerState.activeQuests[0].adventurerIds).toContain(
            adventurer2.id);
})

test("startQuest_snapshotsParticipantCapabilities", () => {
    // Arrange
})