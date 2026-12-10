import { expect, test } from "vitest";
import { PlayerState } from "../../PlayerState";
import { startWoodcutting } from "./startWoodcutting";
import { TreeDefinition } from "./TreeDefinition";

test("startWoodcutting_whenTreeIsAvailable_createsActiveAction",
    () => {
    // Arrange
    const treeDefinition = new TreeDefinition(
        "oak",
        "Oak",
        "forest",
        1
    );
    const playerState = new PlayerState();

    // Act
    startWoodcutting(playerState, treeDefinition);

    const activeAction = playerState.activeWoodcuttingAction;
    if (activeAction === undefined) {
        throw new Error(
            "Expected activeWoodcuttingAction to be defined after " +
            "starting woodcutting."
        )
    }

    // Assert
    expect(activeAction.treeDefinitionId)
        .toBe(treeDefinition.id);
});

test("startWoodcutting_whenTreeIsLocked_doesNotCreateActiveAction",
    () => {
    // Arrange
    const treeDefinition = new TreeDefinition(
        "maple",
        "Maple",
        "forest",

        // Choose a required level higher than the
        // player's starting Woodcutting level.
        2
    );

    const playerState = new PlayerState();

    // Act
    startWoodcutting(
        playerState,
        treeDefinition
    );

    // Assert
    // Prove that no active Woodcutting action was created.
    expect(
        playerState.activeWoodcuttingAction
    ).toBeUndefined();
});