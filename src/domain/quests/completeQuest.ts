import type { PlayerState } from "../PlayerState";
import type { QuestInstance } from "./QuestInstance";

export function completeQuest(
    playerState: PlayerState,
    activeQuest: QuestInstance,
    currentTime: number
): void {
    if (!playerState.activeQuests.some(
        quest =>
            quest === activeQuest)) {
        throw new Error(
            "Quest is not in the list of active quests."
        )
    }
    
    if (currentTime < activeQuest.completesAt) {
        throw new Error(
            "Quest cannot be completed before its completion time."
        );
    }

    playerState.activeQuests =
        playerState.activeQuests.filter(
            (quest) => quest !== activeQuest);
    playerState.completedQuests.push(activeQuest);
}