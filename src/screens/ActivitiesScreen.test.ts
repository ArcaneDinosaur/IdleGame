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
        selectedWoodcuttingLocationId: undefined,
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Woodcutting" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenForestIsSelected_showsStartButtonForForestTree",
    () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition("oak", "Oak", "forest");
    const playerState = new PlayerState();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    expect(
        screen.getByRole(
            "button",
            { name: "Start Cutting" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenForestTreeIsStarted_startsWoodcutting", async () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition("oak", "Oak", "forest");
    const playerState = new PlayerState();
    const user = userEvent.setup();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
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
    const treeDefinition = getTreeDefinition("oak", "Oak", "forest");
    const playerState = new PlayerState();

    startWoodcutting(playerState, treeDefinition);

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: undefined,
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Cutting Oak" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenForestTreeIsBeingCut_disablesStartButton",
    () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition("oak", "Oak", "forest");
    const playerState = new PlayerState();

    startWoodcutting(playerState, treeDefinition);

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    const startButton = screen.getByRole(
        "button",
        { name: "Start Cutting" }
    );
    expect(startButton).toBeDisabled();
});

test("ActivitiesScreen_whenForestTreeIsStarted_showsActiveTree",
    async () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition("oak", "Oak", "forest");
    const playerState = new PlayerState();
    const user = userEvent.setup();

    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Act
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

test("ActivitiesScreen_whenWoodcuttingLocationIsAvailable_showsLocationButton", () => {
    // Arrange
    const locationDefinition =
        new WoodcuttingLocationDefinition(
            "forest",
            "Forest"
        );

    // Act
    render(ActivitiesScreen, {
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: new PlayerState(),
        selectedWoodcuttingLocationId: undefined,
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    expect(
        screen.getByRole(
            "button",
            { name: "Forest" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenForestIsClicked_requestsForestSelection",
    async () => {
    // Arrange
    let selectedLocationId: string | undefined;
    const locationDefinition =
        new WoodcuttingLocationDefinition(
            "forest",
            "Forest"
        );
    const user = userEvent.setup();

    render(ActivitiesScreen, {
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: new PlayerState(),
        selectedWoodcuttingLocationId: undefined,
        onSelectWoodcuttingLocation: (locationId) => {
            selectedLocationId = locationId
        },
        onSelectWoodcuttingTree: () => {}
    });

    // Act
    const forestButton = screen.getByRole(
        "button",
        { name: "Forest" }
    );

    await user.click(forestButton);

    // Assert
    expect(
        selectedLocationId
    ).toBe(locationDefinition.id);
});

test("ActivitiesScreen_whenForestIsSelected_showsForestTreeButton", () => {
    //Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition("oak", "Oak", "forest");
    const playerState = new PlayerState();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    expect(
        screen.getByRole(
            "button",
            { name: "Oak" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenOakIsClicked_requestsOakSelection", async () => {
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition("oak", "Oak", "forest");
    const playerState = new PlayerState();
    const user = userEvent.setup();
    let selectedTreeId: string | undefined;

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: (treeId) => {
            selectedTreeId = treeId;
        }
    });

    const treeButton = screen.getByRole(
        "button",
        { name: "Oak" }
    );

    await user.click(treeButton);

    // Assert
    expect(
        selectedTreeId
    ).toBe(treeDefinition.id);
});






// Helper methods
function getTreeDefinition(
    treeId: string,
    treeName: string,
    location: string
): TreeDefinition {
    return new TreeDefinition(
        treeId,
        treeName,
        location
    );
}