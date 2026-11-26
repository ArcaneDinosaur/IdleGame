import { Adventurer } from "../adventurers/Adventurer";
import { QuestDefinition } from "./QuestDefinition";
import { PlayerState } from "../PlayerState";
import { ActiveQuest } from "./ActiveQuest";

export function startQuest(
    adventurers: Adventurer[],
    questDefinition: QuestDefinition,
    playerState: PlayerState): void {

    // Check for duplicate adventurers
    const adventurerIds = adventurers.map(a => a.id);
    const uniqueAdventurerIds = new Set(adventurerIds);
    if (uniqueAdventurerIds.size !== adventurerIds.length) {
        throw new Error(
            "Duplicate adventurer detected in the participants list.");
    }

    const activeQuest = new ActiveQuest(
        questDefinition.id,
        adventurerIds);

    playerState.activeQuests.push(activeQuest);
}