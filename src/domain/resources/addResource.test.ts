import { expect, test } from "vitest";
import { PlayerState } from "../PlayerState";
import { addResource } from "./addResource";

test("addResource_whenResourceIsNotOwned_createsResourceState", () => {
    // Arrange
    const playerState = new PlayerState();

    // Act
    addResource(
        // What information does addResource need
        // to identify the resource and know how much to add?
        playerState,
        "guild-supplies",
        10
    );

    // Assert
    expect(
        playerState.resources
    ).toHaveLength(1);

    // Get the ResourceState that was created.
    const resourceState = playerState.resources[0];

    // Prove it belongs to "guild-supplies".
    expect(
        resourceState.resourceDefinitionId
    ).toBe("guild-supplies");

    // Prove its amount equals the amount that was added.
    expect(
        resourceState.amount
    ).toBe(10);
});

test("addResource_whenResourceIsAlreadyOwned_increasesExistingAmount",
    () => {
    // Arrange
    const playerState = new PlayerState();

    addResource(
        playerState,
        "guild-supplies",
        10
    );

    // Act
    addResource(
        playerState,
        "guild-supplies",
        
        // Add some more Guild Supplies.
        5
    );

    // Assert
    // Prove we still have only one ResourceState.
    const resourceState = playerState.resources[0];
    expect(
        playerState.resources
    ).toHaveLength(1);

    // Prove the existing state's amount is now
    // the original amount + the newly added amount.
    expect(
        resourceState.amount
    ).toBe(15);
});

test("addResource_whenResourceIsNotOwned_increasesTotalEarned", () => {
    // Arrange
    const playerState = new PlayerState();

    // Act
    addResource(
        playerState,
        "guild-supplies",
        10
    );

    // Assert
    const resourceState = playerState.resources[0];

    // Prove totalEarned equals the amount that was added.
    expect(
        resourceState.totalEarned
    ).toBe(10);
});

test("addResource_whenResourceIsAlreadyOwned_increasesTotalEarned",
    () => {
    // Arrange
    const playerState = new PlayerState();

    addResource(
        playerState,
        "guild-supplies",
        10
    );

    // Act
    addResource(
        playerState,
        "guild-supplies",
        5
    );

    // Assert
    const resourceState = playerState.resources[0];

    // Prove totalEarned contains everything ever added,
    // not just the most recent addition.
    expect(
        resourceState.totalEarned
    ).toBe(15);
});