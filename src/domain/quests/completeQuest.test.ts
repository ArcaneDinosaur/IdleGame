import { expect, test } from "vitest";
import { Adventurer } from "../adventurers/Adventurer";
import { AdventurerStats } from "../adventurers/AdventurerStats";
import { CapabilityDefinition } from "../adventurers/CapabilityDefinition";
import { PlayerState } from "../PlayerState";
import { QuestDefinition } from "./QuestDefinition";
import { startQuest } from "./startQuest";
import { completeQuest } from "./completeQuest";

test("completeQuest_whenQuestIsNotReady_throwsError", () => {
    // Arrange     
    const participants = [];
    const numberOfAdventurers = 1
    for (let i = 0; i < numberOfAdventurers; i++) {
        const adventurerStats = new AdventurerStats(
            10, 20, 30, 40
        );
 
        const adventurer = new Adventurer(
            crypto.randomUUID(),
            adventurerStats);
        participants.push(adventurer);
    }

    const capabilityDefinitions = [
        new CapabilityDefinition(
            "combat",
            0.25,
            0,
            0.5,
            0.25
        )
    ];

    const questDurationMs = 300000; // 5 minutes in milliseconds
    const questDefinition = new QuestDefinition(
        crypto.randomUUID(),
        questDurationMs
    );
    
    const playerState = new PlayerState();
        
    // 1. Construct specific date using components (Month is 0-indexed)
    const specificDate = new Date(2026, 10, 28, 14, 30, 0); // Nov 28, 2026, 14:30:00

    // 2. Get millisecond timestamp
    const currentTime = specificDate.getTime();

    startQuest(
        participants,
        questDefinition,
        playerState,
        capabilityDefinitions,
        currentTime
    );

    const activeQuest = playerState.activeQuests[0];

    const earlyCompletionTime = activeQuest.completesAt - 1;

    // Act & Assert
    expect(() => completeQuest(
        playerState,
        activeQuest,
        earlyCompletionTime
    )).toThrow(
        "Quest cannot be completed before its completion time."
    );

})

test("completeQuest_whenQuestIsNotActive_throwsError", () => {
    // Arrange  
    const {
        playerState: playerState,

    } = setupArrange(1);

    const activeQuest = playerState.activeQuests[0];
    playerState.activeQuests.pop();

    const completionTime = activeQuest.completesAt + 1;

    expect(playerState.activeQuests.length).toBe(0);

    // Act & Assert
    expect(() =>
        completeQuest(
            playerState,
            activeQuest,
            completionTime
        )).toThrow(
            "Quest is not in the list of active quests"
        );
})

test("completeQuest_whenQuestIsReady_movesQuestToCompleted", () => {
    // Arrange

})






// Helper function to set up the Arrange phase for tests
function setupArrange(adventurers: number = 1): ArrangeObject {        
    const participants = [];
    for (let i = 0; i < adventurers; i++) {
        const adventurerStats = new AdventurerStats(
            10, 20, 30, 40
        );
 
        const adventurer = new Adventurer(
            crypto.randomUUID(),
            adventurerStats);
        participants.push(adventurer);
    }

    const capabilityDefinitions = [
        new CapabilityDefinition(
            "combat",
            0.25,
            0,
            0.5,
            0.25
        )
    ];

    const questDurationMs = 300000; // 5 minutes in milliseconds
    const questDefinition = new QuestDefinition(
        crypto.randomUUID(),
        questDurationMs
    );
    
    const playerState = new PlayerState();
        
    // 1. Construct specific date using components (Month is 0-indexed)
    const specificDate = new Date(2026, 10, 28, 14, 30, 0); // Nov 28, 2026, 14:30:00

    // 2. Get millisecond timestamp
    const currentTime = specificDate.getTime();

    return {
        participants,
        capabilityDefinitions,
        questDefinition,
        playerState,
        currentTime,
        questDurationMs
    };
}

type ArrangeObject = {
    participants: Adventurer[];
    capabilityDefinitions: CapabilityDefinition[];
    questDefinition: QuestDefinition;
    playerState: PlayerState;
    currentTime: number;
    questDurationMs: number;
}