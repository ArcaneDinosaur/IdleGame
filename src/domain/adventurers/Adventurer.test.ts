import { expect, test } from "vitest";
import { Adventurer } from "./Adventurer";
import { AdventurerStats } from "./AdventurerStats";

test("Adventurer_whenCreated_startsAtLevelOne", () => {
    // Arrange & Act
    const adventurer = new Adventurer(
        "adventurer-1",
        new AdventurerStats(
            8,
            5,
            4,
            6
        )
    );

    // Assert
    // Prove a newly created adventurer starts at level 1.
    expect(
        adventurer.level
    ).toBe(1);
});