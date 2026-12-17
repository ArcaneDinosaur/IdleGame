import { expect, test } from "vitest";
import { QuestDefinition } from "./QuestDefinition";
import { ClaimableReward } from "./ClaimableReward";
import { ClaimableType } from "./ClaimableType";

test("QuestDefinition_whenCreated_retainsClaimableRewards", () => {
    // Arrange
    const reward = new ClaimableReward(
        "guild-supplies",
        10,
        ClaimableType.Resource
    );

    // Act
    const questDefinition = new QuestDefinition(
        "clear-the-cellar",
        300000,
        [],

        // Supply the quest's claimable rewards.
        [reward],
        0
    );

    // Assert
    // Prove the definition retained the reward.
    expect(
        questDefinition.claimableRewards
    ).toContain(reward);
});

test("QuestDefinition_whenCreated_retainsAdventurerExperience", () => {
    // Arrange
    const adventurerExperience = 100;

    // Act
    const definition = new QuestDefinition(
        "clear-the-cellar",
        300000,
        [],
        [],
        adventurerExperience
    );

    // Assert
    expect(
        definition.adventurerExperienceReward
    ).toBe(100);
});