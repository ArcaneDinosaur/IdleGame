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
        // NEW:
        // Add some more Guild Supplies.
    );

    // Assert
    // NEW:
    // Prove we still have only one ResourceState.

    const resourceState = playerState.resources[0];

    // NEW:
    // Prove the existing state's amount is now
    // the original amount + the newly added amount.
});