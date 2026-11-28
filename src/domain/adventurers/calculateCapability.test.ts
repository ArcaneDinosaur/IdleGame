import { test, expect } from "vitest";
import { AdventurerStats } from "./AdventurerStats";
import { CapabilityDefinition } from "./CapabilityDefinition";
import { calculateCapability } from "./calculateCapability";

test("calculateCapability_usesWeightedStats", () => {
    // Arrange
    const stats = new AdventurerStats(10, 20, 30, 40);
    const capabilityDefinition = new CapabilityDefinition(
        "combat",
        0.25,
        0,
        0.5,
        0.25
    );

    // Act
    const capabilityValue = calculateCapability(
        stats,
        capabilityDefinition
    );

    // Assert
    const expectedValue = Math.floor(
        (10 * 0.25) +
        (20 * 0) +
        (30 * 0.5) +
        (40 * 0.25)
    );
    expect(capabilityValue).toBe(expectedValue);
});