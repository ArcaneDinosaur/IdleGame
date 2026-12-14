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

test("Adventurer_whenCreated_startsWithZeroTotalExperience", () => {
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
    // Prove a new adventurer has earned no experience yet.
    expect(
        adventurer.totalExperience
    ).toBe(0);
});