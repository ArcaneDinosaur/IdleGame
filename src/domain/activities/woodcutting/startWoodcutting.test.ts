import { expect, test } from "vitest";
import { PlayerState } from "../../PlayerState";

test("startWoodcutting_whenTreeIsAvailable_createsActiveAction",
    () => {
    // Arrange
    const treeDefinition = { id: "oak" };
    const playerState = new PlayerState();
    // 1. Construct specific date using components (Month is 0-indexed)
    const specificDate = new Date(2026, 10, 28, 14, 30, 0); // Nov 28, 2026, 14:30:00

    // 2. Get millisecond timestamp
    const currentTime = specificDate.getTime();

    // Act
    startWoodcutting(playerState, treeDefinition, currentTime);

    // Assert
    expect(playerState.activeWoodcuttingAction).toBeDefined();
    expect(playerState.activeWoodcuttingAction.treeDefinitionId)
        .toBe(treeDefinition.id);
})