import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/svelte'
import '@testing-library/jest-dom/vitest'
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