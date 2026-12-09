import { expect, test } from 'vitest'
import { TreeDefinition } from "./TreeDefinition";

test("TreeDefinition_whenCreated_hasRequiredWoodcuttingLevel", () => {
    // Arrange & Act
    const treeDefinition = new TreeDefinition(
        "oak",
        "Oak",
        "forest",
        1
    );

    // Assert
    // NEW:
    // Prove the definition retained that requirement.
    expect(
        treeDefinition.requiredWoodcuttingLevel
    ).toBe(1);
});