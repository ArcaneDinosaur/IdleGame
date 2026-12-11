import { expect, test } from "vitest";
import { PlayerState } from "./PlayerState";

test("PlayerState_whenCreated_hasWoodcuttingLevelOne", () => {
    // Arrange & Act
    const playerState = new PlayerState();
    
    // Assert that the player's Woodcutting level is 1.
    expect(
        playerState.woodcuttingLevel
    ).toBe(1);
});

test("PlayerState_whenCreated_hasEmptyResources", () => {
    // Arrange & Act
    const playerState = new PlayerState();

    // Assert
    // Prove the player's resource collection exists
    // and begins empty.
    expect(
        playerState.resources
    ).toHaveLength(0);
});