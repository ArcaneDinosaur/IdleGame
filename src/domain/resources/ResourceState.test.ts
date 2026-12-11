import { expect, test } from "vitest";
import { ResourceState } from "./ResourceState";

test("ResourceState_whenCreated_startsWithZeroAmount", () => {
    // Arrange & Act
    const resourceState = new ResourceState(
        // Identify which ResourceDefinition this state belongs to.
        "guild-supplies"
    );

    // Assert
    // Prove the state retained the resource definition ID.
    expect(
        resourceState.resourceDefinitionId
    ).toBe("guild-supplies");

    // Prove its amount begins at zero.
    expect(
        resourceState.amount
    ).toBe(0);
});

test("ResourceState_whenCreated_startsWithZeroTotalEarned", () => {
    // Arrange & Act
    const resourceState = new ResourceState(
        "guild-supplies"
    );

    // Assert
    // Prove total earned begins at zero.
    expect(
        resourceState.totalEarned
    ).toBe(0);
});
