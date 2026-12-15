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

test("AdventurerProgressionDefinition_whenMilestonesAreUnsorted_throwsError", () => {
    // Arrange
    const level2 = new LevelMilestoneDefinition(2, 100);
    const level3 = new LevelMilestoneDefinition(3, 250);

    const unsortedMilestones = [
        level3,
        level2
    ];

    // Act & Assert
    expect(
        () => new AdventurerProgressionDefinition(
            unsortedMilestones
        )
    ).toThrow(
        "Milestones must be ordered ascending by level."
    );
});

test("AdventurerProgressionDefinition_whenExperienceRequirementsAreUnsorted_throwsError", () => {
    // Arrange
    const level2 = new LevelMilestoneDefinition(2, 250);
    const level3 = new LevelMilestoneDefinition(3, 100);

    const milestones = [
        level2,
        level3
    ];

    // Act & Assert
    expect(
        () => new AdventurerProgressionDefinition(
            milestones
        )
    ).toThrow(
        "Milestone experience requirements must be strictly increasing."
    );
});