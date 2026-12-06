import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/svelte'
import ActivitiesScreen from './ActivitiesScreen.svelte'
import { TreeDefinition }
    from '../domain/activities/woodcutting/TreeDefinition'
import { PlayerState } from '../domain/PlayerState'
import userEvent from '@testing-library/user-event'
import { startWoodcutting } from '../domain/activities/woodcutting/startWoodcutting'
import { WoodcuttingLocationDefinition }
    from '../domain/activities/woodcutting/WoodcuttingLocationDefinition'

test("ActivitiesScreen_whenLoaded_showsWoodcuttingActivity", () => {
    // Arrange
    const playerState = new PlayerState();
    
    // Act
    render(ActivitiesScreen, {
        playerState: playerState,
    });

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
    const playerState = new PlayerState();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        playerState: playerState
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
    const playerState = new PlayerState();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        playerState: playerState
    });

    // Assert
    expect(
        screen.getByRole(
            "button",
            { name: "Start Cutting" }
        )
    ).toBeInTheDocument();
})

test("ActivitiesScreen_whenStartCuttingIsClicked_startsWoodcutting", async () => {
    // Arrange
    const treeDefinition = new TreeDefinition("oak", "Oak");
    const playerState = new PlayerState();
    const user = userEvent.setup();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        playerState: playerState
    });

    const startButton = screen.getByRole(
        "button",
        { name: "Start Cutting" }
    );

    await user.click(startButton);

    // Assert
    expect(
        playerState.activeWoodcuttingAction?.treeDefinitionId
    ).toBe(treeDefinition.id);
});

test("ActivitiesScreen_whenWoodcuttingIsActive_showsActiveTree", () => {
    // Arrange
    const treeDefinition = new TreeDefinition("oak", "Oak");
    const playerState = new PlayerState();

    startWoodcutting(playerState, treeDefinition);

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        playerState: playerState
    });

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Cutting Oak" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenTreeIsBeingCut_disablesStartButton", () => {
    // Arrange
    const treeDefinition = new TreeDefinition("oak", "Oak");
    const playerState = new PlayerState();

    startWoodcutting(playerState, treeDefinition);

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        playerState: playerState
    });

    // Assert
    const startButton = screen.getByRole(
        "button",
        { name: "Start Cutting" }
    );
    expect(startButton).toBeDisabled();
});

test("ActivitiesScreen_whenWoodcuttingIsAvailable_showsForestLocation",
    () => {
    // Arrange
    const treeDefinition = new TreeDefinition("oak", "Oak");
    const playerState = new PlayerState();

    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState
    });

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Forest" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenStartCuttingIsClicked_showsActiveTree", async () => {
    // Arrange
    const treeDefinition = new TreeDefinition("oak", "Oak");
    const playerState = new PlayerState();
    const user = userEvent.setup();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        playerState: playerState
    });

    const startButton = screen.getByRole(
        "button",
        { name: "Start Cutting" }
    );

    await user.click(startButton);

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Cutting Oak" }
        )
    ).toBeInTheDocument();
});