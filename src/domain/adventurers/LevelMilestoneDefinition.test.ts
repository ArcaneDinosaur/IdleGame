import { expect, test } from "vitest";
import { LevelMilestoneDefinition } from "./LevelMilestoneDefinition";

test("LevelMilestoneDefinition_whenCreated_retainsProgressionData", () => {
    // Arrange & Act
    const milestone = new LevelMilestoneDefinition(
        // Target level
        2,
        // Total experience required
        100
    );

    // Assert
    // Prove the target level was retained.
    expect(
        milestone.targetLevel
    ).toBe(2);

    // Prove the total experience requirement was retained.
    expect(
        milestone.totalExperienceRequired
    ).toBe(100);
});