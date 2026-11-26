import { test, expect } from "vitest";
import { startQuest } from "./startQuest";
import { Adventurer } from "../adventurers/Adventurer";
import { QuestDefinition } from "./QuestDefinition";
import { PlayerState } from "../PlayerState";

test("startQuest_whenQuestIsValid_createsActiveQuest", () => {
    // Arrange
    const adventurer = new Adventurer(crypto.randomUUID());
    const questDefinition = new QuestDefinition(crypto.randomUUID());
    const playerState = new PlayerState();

    // Act
    startQuest([adventurer], questDefinition, playerState);

    // Assert
    expect(playerState.activeQuests.length).toBe(1);
    expect(playerState.activeQuests[0].questDefinitionId).toBe(questDefinition.id);
    expect(playerState.activeQuests[0].adventurerIds).toContain(adventurer.id);

})

test("startQuest_whenAdventurerIsDuplicated_throwsError", () => {
    // Arrange
    const adventurer = new Adventurer(crypto.randomUUID());
    const questDefinition = new QuestDefinition(crypto.randomUUID());
    const playerState = new PlayerState();

    const participants = [adventurer, adventurer]; // Duplicate adventurer

    // Act & Assert
    expect(() => startQuest(participants, questDefinition, playerState)).toThrow(
        "Duplicate adventurer detected in the participants list.");
})