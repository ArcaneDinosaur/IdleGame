import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/svelte'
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