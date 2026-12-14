import { expect, test } from "vitest";
import { LevelMilestoneDefinition } from "./LevelMilestoneDefinition";
import { AdventurerProgressionDefinition } from "./AdventurerProgressionDefinition";

test("AdventurerProgressionDefinition_whenCreated_retainsLevelMilestones", () => {
    // Arrange
    const milestone = new LevelMilestoneDefinition(
        2,
        100
    );

    const adventurerProgressionDefinition = new AdventurerProgressionDefinition(
        [milestone]
    );

    // Assert
    expect(
        adventurerProgressionDefinition.levelMilestones
    ).toHaveLength(1);

    expect(
        adventurerProgressionDefinition.levelMilestones[0].targetLevel
    ).toBe(2);

    expect(
        adventurerProgressionDefinition.levelMilestones[0].totalExperienceRequired
    ).toBe(100);
});