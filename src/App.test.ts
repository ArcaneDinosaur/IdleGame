import { expect, test } from 'vitest'
import { act, render, screen } from '@testing-library/svelte'
import userEvent from '@testing-library/user-event'
import App from './App.svelte'

test("App_whenLoaded_showsActivitiesScreen", () => {
    // Arrange & Act
    render(App);

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Activities" }
        )
    ).toBeInTheDocument();
});

test("App_whenQuestsNavigationIsSelected_showsQuestsScreen", async () => {
    // Arrange
    const user = userEvent.setup();
    render(App);

    // Act
    const questsButton = screen.getByRole(
        "button",
        { name: "Quests" }
    );

    await user.click(questsButton);

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Quests" }
        )
    ).toBeInTheDocument();
});

test("App_whenActivitiesNavigationIsSelected_showsActivitiesScreen", async () => {
    // Arrange
    const user = userEvent.setup();
    render(App);

    // Act
    const questsButton = screen.getByRole(
        "button",
        { name: "Quests" }
    );

    const activitiesButton = screen.getByRole(
        "button",
        { name: "Activities" }
    );

    await user.click(questsButton);

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Quests" }
        )
    ).toBeInTheDocument();
    
    await user.click(activitiesButton);

    expect(
        screen.getByRole(
            "heading",
            { name: "Activities" }
        )
    ).toBeInTheDocument();
});

test("App_whenGuildNavigationIsSelected_showsGuildScreen", async () => {
    // Arrange
    const user = userEvent.setup();
    render(App);

    // Act

    const activitiesButton = screen.getByRole(
        "button",
        { name: "Activities" }
    );

    const guildButton = screen.getByRole(
        "button",
        { name: "Guild" }
    );

    const questsButton = screen.getByRole(
        "button",
        { name: "Quests" }
    );

    await user.click(questsButton);

    // Assert
    expect(
        screen.getByRole(
            "heading",
            { name: "Quests" }
        )
    ).toBeInTheDocument();
    
    await user.click(activitiesButton);

    expect(
        screen.getByRole(
            "heading",
            { name: "Activities" }
        )
    ).toBeInTheDocument();
    
    await user.click(guildButton);

    expect(
        screen.getByRole(
            "heading",
            { name: "Guild" }
        )
    ).toBeInTheDocument();
});

test("App_whenLoaded_marksActivitiesNavigationAsSelected", () => {
    // Arrange & Act
    render(App);

    const activitiesButton = screen.getByRole(
        "button",
        { name: "Activities" }
    );

    // Assert
    expect(
        activitiesButton
    ).toHaveAttribute(
        "aria-pressed", "true"
    );
});

test("App_whenQuestsNavigationIsSelected_updatesSelectedNavigationState", async () => {
    // Arrange
    const user = userEvent.setup();
    render(App);

    const activitiesButton = screen.getByRole(
        "button",
        { name: "Activities" }
    );

    const questsButton = screen.getByRole(
        "button",
        { name: "Quests" }
    );

    // Act
    await user.click(questsButton);

    // Assert
    expect(
        activitiesButton
    ).toHaveAttribute(
        "aria-pressed", "false"
    );

    expect(
        questsButton
    ).toHaveAttribute(
        "aria-pressed", "true"
    );
});

test("App_whenGuildNavigationIsSelected_updatesSelectedNavigationState", async () => {
    // Arrange
    const user = userEvent.setup();
    render(App);

    const activitiesButton = screen.getByRole(
        "button",
        { name: "Activities" }
    );

    const guildButton = screen.getByRole(
        "button",
        { name: "Guild" }
    );

    const questsButton = screen.getByRole(
        "button",
        { name: "Quests" }
    );

    // Act
    await user.click(guildButton);

    // Assert
    expect(
        activitiesButton
    ).toHaveAttribute(
        "aria-pressed", "false"
    );

    expect(
        guildButton
    ).toHaveAttribute(
        "aria-pressed", "true"
    );
});

test(
    "App_whenReturningToActivities_preservesSelectedWoodcuttingLocation",
    async () => {
        // Arrange
        const user = userEvent.setup();
        render(App);

        // Act

        const activitiesButton = screen.getByRole(
            "button",
            { name: "Activities" }
        );

        const forestButton = screen.getByRole(
            "button",
            { name: "Forest" }
        );

        const guildButton = screen.getByRole(
            "button",
            { name: "Guild" }
        );

        await user.click(forestButton);
        expect(
            screen.getByRole(
                "heading",
                { name: "Oak" }
            )
        ).toBeInTheDocument();

        await user.click(guildButton);
        await user.click(activitiesButton);

        // Assert
        expect(
            screen.getByRole(
                "heading",
                { name: "Oak" }
            )
        ).toBeInTheDocument();
    }
);