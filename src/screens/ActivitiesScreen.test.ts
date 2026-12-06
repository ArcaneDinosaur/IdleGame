import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/svelte'
import ActivitiesScreen from './ActivitiesScreen.svelte'
import { TreeDefinition }
    from '../domain/activities/woodcutting/TreeDefinition'

test("ActivitiesScreen_whenLoaded_showsWoodcuttingActivity", () => {
    // Arrange & Act
    render(ActivitiesScreen);

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Woodcutting" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenWoodcuttingIsAvailable_showsOakTree", () => {
    // Arrange
    const treeDefinition = new TreeDefinition("oak", "Oak");

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition]
    });
    
    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Oak" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenTreeIsAvailable_showsStartButton", () => {
    // Arrange
    const treeDefinition = new TreeDefinition("oak", "Oak");

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition]
    });

    // Assert
    expect(
        screen.getByRole(
            "button",
            { name: "Start Cutting" }
        )
    ).toBeInTheDocument();
})