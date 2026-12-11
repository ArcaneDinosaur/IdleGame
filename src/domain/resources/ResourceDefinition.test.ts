import { expect, test } from "vitest";
import { ResourceDefinition } from "./ResourceDefinition";

test("ResourceDefinition_whenCreated_retainsDefinitionData", () => {
    // Arrange & Act
    const resourceDefinition = new ResourceDefinition(
        // Supply the resource's stable ID,
        // display name,
        // and description.
        "guild-supplies",
        "Guild Supplies",
        "General supplies used by the Guild"
    );

    // Assert
    // Prove all three values were retained.
    expect(
        resourceDefinition.id
    ).toBe("guild-supplies");

    expect(
        resourceDefinition.name
    ).toBe("Guild Supplies");

    expect(
        resourceDefinition.description
    ).toBe("General supplies used by the Guild");
});