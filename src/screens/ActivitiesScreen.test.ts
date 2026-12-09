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
        selectedWoodcuttingTreeId: undefined,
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
        selectedWoodcuttingTreeId: undefined,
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
        selectedWoodcuttingTreeId: undefined,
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
        selectedWoodcuttingTreeId: undefined,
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
        selectedWoodcuttingTreeId: undefined,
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
        selectedWoodcuttingTreeId: undefined,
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

test("ActivitiesScreen_whenOakIsSelected_showsCutTreeButton", () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition(
        "oak",
        "Oak",
        "forest"
    );
    const playerState = new PlayerState();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        selectedWoodcuttingTreeId: "oak",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    expect(
        screen.getByRole(
            "button",
            { name: "Cut Tree" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenCutTreeIsClicked_startsSelectedTree",
    async () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition(
        "oak",
        "Oak",
        "forest"
    );
    const playerState = new PlayerState();
    const user = userEvent.setup();

    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        selectedWoodcuttingTreeId: "oak",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Act
    const cutTreeButton = screen.getByRole(
        "button",
        { name: "Cut Tree" }
    );

    await user.click(cutTreeButton);

    // Assert
    expect(
        playerState.activeWoodcuttingAction?.treeDefinitionId
    ).toBe(treeDefinition.id);
});

test("ActivitiesScreen_whenCutTreeIsClicked_showsActiveTree",
    async () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition(
        "oak",
        "Oak",
        "forest"
    );
    const playerState = new PlayerState();
    const user = userEvent.setup();

    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        selectedWoodcuttingTreeId: "oak",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Act
    const cutTreeButton = screen.getByRole(
        "button",
        { name: "Cut Tree" }
    );

    await user.click(cutTreeButton);

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Cutting Oak" }
        )
    ).toBeInTheDocument();
});

test("ActivitiesScreen_whenForestTreeIsVisible_doesNotShowStartCuttingButton",
    () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition(
        "oak",
        "Oak",
        "forest"
    );
    const playerState = new PlayerState();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        selectedWoodcuttingTreeId: undefined,
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    expect(
        screen.queryByRole(
            "button",
            { name: "Start Cutting" }
        )
    ).not.toBeInTheDocument();
});

test("ActivitiesScreen_whenSelectedTreeIsBeingCut_disablesCutTreeButton",
    () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );
    const treeDefinition = getTreeDefinition(
        "oak",
        "Oak",
        "forest"
    );
    const playerState = new PlayerState();

    startWoodcutting(
        playerState,
        treeDefinition
    );

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        selectedWoodcuttingTreeId: "oak",
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    const cutTreeButton = screen.getByRole(
        "button",
        { name: "Cut Tree" }
    );

    expect(
        cutTreeButton
    ).toBeDisabled();
});

test("ActivitiesScreen_whenDifferentLocationIsSelected_keepsActiveWoodcutting",
    () => {
    // Arrange
    const treeDefinition = getTreeDefinition(
        "oak",
        "Oak",
        "forest"
    );
    const playerState = new PlayerState();

    startWoodcutting(
        playerState,
        treeDefinition
    );

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        playerState: playerState,

        // Simulate the UI browsing a different location.
        selectedWoodcuttingLocationId: "mountains",

        selectedWoodcuttingTreeId: undefined,
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    expect(
        playerState.activeWoodcuttingAction?.treeDefinitionId
    ).toBe(treeDefinition.id);
});

test("ActivitiesScreen_whenSelectedTreeIsNotBeingCut_enablesCutTreeButton",
    () => {
    // Arrange
    const activeTreeDefinition = getTreeDefinition(
        "oak",
        "Oak",
        "forest"
    );

    const selectedTreeDefinition = getTreeDefinition(
        "maple",
        "Maple",
        "forest",
        10
    );

    const playerState = new PlayerState();

    startWoodcutting(
        playerState,
        activeTreeDefinition
    );

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [
            activeTreeDefinition,
            selectedTreeDefinition
        ],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        selectedWoodcuttingTreeId: "maple",

        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    expect(
        screen.getByRole(
            "button",
            { name: "Cut Tree" }
        )
    ).not.toBeDisabled();
});

test("ActivitiesScreen_whenTreeRequiresHigherWoodcuttingLevel_disablesTreeButton",
    () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );

    const treeDefinition = getTreeDefinition(
        // Create a tree whose required Woodcutting level
        // is higher than the player's starting level.
        "birch",
        "Birch",
        "forest",
        2
    );

    const playerState = new PlayerState();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        selectedWoodcuttingTreeId: undefined,
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    // NEW:
    // Find the tree's button and prove it is disabled.
    const treeButton = screen.getByRole(
        "button",
        { name: "Birch" }
    );

    expect(
        treeButton
    ).toBeDisabled();
});

test("ActivitiesScreen_whenWoodcuttingLevelMeetsTreeRequirement_enablesTreeButton",
    () => {
    // Arrange
    const locationDefinition = new WoodcuttingLocationDefinition(
        "forest",
        "Forest"
    );

    const treeDefinition = getTreeDefinition(
        // Create a tree whose required Woodcutting level
        // exactly matches the player's Woodcutting level.
        "oak",
        "Oak",
        "forest",
        1
    );

    const playerState = new PlayerState();

    // Act
    render(ActivitiesScreen, {
        treeDefinitions: [treeDefinition],
        woodcuttingLocationDefinitions: [locationDefinition],
        playerState: playerState,
        selectedWoodcuttingLocationId: "forest",
        selectedWoodcuttingTreeId: undefined,
        onSelectWoodcuttingLocation: () => {},
        onSelectWoodcuttingTree: () => {}
    });

    // Assert
    // Find the tree button and prove it is enabled.
    const treeButton = screen.getByRole(
        "button",
        { name: "Oak" }
    );

    expect(
        treeButton
    ).toBeEnabled();
});







// Helper methods
function getTreeDefinition(
    treeId: string,
    treeName: string,
    location: string,
    requiredWoodcuttingLevel: number = 1
): TreeDefinition {
    return new TreeDefinition(
        treeId,
        treeName,
        location,
        requiredWoodcuttingLevel
    );
}