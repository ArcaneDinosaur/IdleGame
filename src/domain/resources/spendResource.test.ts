import { expect, test } from "vitest";
import { PlayerState } from "../PlayerState";
import { addResource } from "./addResource";
import { spendResource } from "./spendResource";

test("spendResource_whenResourceHasEnoughAmount_decreasesAmount", () => {
    // Arrange
    const playerState = new PlayerState();

    // Act
    addResource(
        playerState,
        "guild-supplies",
        10
    );

    spendResource(
        playerState,
        "guild-supplies",
        4
    )

    // Assert
    const resourceState = playerState.resources[0];

    // Prove amount.
    expect(
        resourceState.amount
    ).toBe(6);
})

test("spendResource_whenResourceIsNotOwned_throws", () => {
    // Arrange
    const playerState = new PlayerState();

    // Act & Assert
    // Call spendResource for "guild-supplies"
    // even though the player owns none,
    // and prove that the call throws.
    expect(
        () => spendResource(
            playerState,
            "guild-supplies",
            4
        )
    ).toThrow(
        "Resource guild-supplies is not owned."
    );
});

test("spendResource_whenResourceHasInsufficientAmount_throwsWithoutChangingAmount",
    () => {
    // Arrange
    const playerState = new PlayerState();

    addResource(
        playerState,
        "guild-supplies",
        10
    );

    // Act & Assert
    // Attempt to spend 15 Guild Supplies
    // and prove the operation throws.
    expect(
        () => spendResource(
            playerState,
            "guild-supplies",
            15
        )
    ).toThrow(
        "Insufficient amount of resource guild-supplies"
    );

    const resourceState = playerState.resources[0];

    // Prove the failed spend left the original
    // amount of 10 untouched.
    expect(
        resourceState.amount
    ).toBe(10);
});

test("spendResource_whenResourceIsSpent_doesNotDecreaseTotalEarned",
    () => {
    // Arrange
    const playerState = new PlayerState();

    addResource(
        playerState,
        "guild-supplies",
        10
    );

    // Act
    spendResource(
        playerState,
        "guild-supplies",
        4
    );

    // Assert
    const resourceState = playerState.resources[0];

    // Repeated behavior: current balance decreases.
    expect(
        resourceState.amount
    ).toBe(6);

    // Prove totalEarned still represents everything
    // the player has earned, regardless of spending.
    expect(
        resourceState.totalEarned
    ).toBe(10);
});