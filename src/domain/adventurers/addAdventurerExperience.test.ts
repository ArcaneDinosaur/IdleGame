import { describe, expect, test } from "vitest";
import { Adventurer } from "./Adventurer";
import { addAdventurerExperience } from "./addAdventurerExperience";
import { LevelMilestoneDefinition } from "./LevelMilestoneDefinition";
import { AdventurerProgressionDefinition } from "./AdventurerProgressionDefinition";

describe("addAdventurerExperience", () => {
    test("addAdventurerExperience_whenExperienceIsGained_increasesExperience", () => {
        // Arrange
        const adventurer = new Adventurer(
            "adventurer-1",
            {
                strength: 10,
                dexterity: 10,
                intelligence: 10,
                vitality: 10,
            },
        );

        const progression = new AdventurerProgressionDefinition([]);

        // Act
        addAdventurerExperience(
            adventurer,
            10,
            progression
        );

        // Assert
        expect(
            adventurer.totalExperience
        ).toBe(10);
    });

    test("addAdventurerExperience_whenExperienceReachesLevelMilestone_increasesLevel", () => {
        // Arrange
        const adventurer = new Adventurer(
            "adventurer-1",
            {
                strength: 10,
                dexterity: 10,
                intelligence: 10,
                vitality: 10,
            },
        );

        const milestone = new LevelMilestoneDefinition(
            2,
            100
        );

        const progression = new AdventurerProgressionDefinition(
            [milestone]
        );

        // Act
        addAdventurerExperience(
            adventurer,
            /* enough XP to reach the milestone */
            100,
            /* progression */
            progression
        );

        // Assert
        expect(adventurer.level).toBe(2);
    });

    test("addAdventurerExperience_whenCurrentLevelExceedsEarnedMilestones_doesNotDecreaseLevel", () => {
        // Arrange
        const adventurer = new Adventurer(
            "adventurer-1",
            {
                strength: 10,
                dexterity: 10,
                intelligence: 10,
                vitality: 10,
            }
        );

        adventurer.level = 3;
        adventurer.totalExperience = 150;

        const progression = new AdventurerProgressionDefinition([
            new LevelMilestoneDefinition(2, 100),
            new LevelMilestoneDefinition(3, 350)
        ]);

        // Act
        addAdventurerExperience(
            adventurer,
            10,
            progression
        );

        // Assert
        expect(
            adventurer.level
        ).toBe(3);
    });

    test("addAdventurerExperience_whenExperienceCrossesMultipleMilestones_increasesMultipleLevels", () => {
        // Arrange
        const adventurer = new Adventurer(
            "adventurer-1",
            {
                strength: 10,
                dexterity: 10,
                intelligence: 10,
                vitality: 10,
            }
        );

        const progression = new AdventurerProgressionDefinition([
            new LevelMilestoneDefinition(2, 100),
            new LevelMilestoneDefinition(3, 350),
            new LevelMilestoneDefinition(4, 850)
        ]);

        // Act
        addAdventurerExperience(
            adventurer,
            851,
            progression
        );

        // Assert
        expect(
            adventurer.level
        ).toBe(4);
    });
});
