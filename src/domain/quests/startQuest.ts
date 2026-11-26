import { Adventurer } from "../adventurers/Adventurer";
import { QuestDefinition } from "./QuestDefinition";
import { PlayerState } from "../PlayerState";
import { ActiveQuest } from "./ActiveQuest";

export function startQuest(adventurer: Adventurer, questDefinition: QuestDefinition, playerState: PlayerState): void {
    const activeQuest = new ActiveQuest(questDefinition.id, [adventurer.id]);

    playerState.activeQuests.push(activeQuest);
}